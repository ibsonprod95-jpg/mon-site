# Configurer le suivi des déclarations

Le suivi reste désactivé tant que Supabase et les informations de confidentialité ne sont pas configurés. Ne publiez jamais de clé privée, notamment `service_role`, dans le site, dans GitHub ou dans une conversation.

## 1. Créer la base et le stockage privé

1. Créez un projet Supabase et gardez son URL et ses clés dans un gestionnaire sécurisé.
2. Pour une nouvelle base, exécutez `schema.sql`. Pour une base déjà créée, vérifiez l’historique avec `supabase migration list --remote`, puis appliquez uniquement les migrations manquantes dans l’ordre. Réconciliez l’historique si d’anciennes migrations déjà présentes apparaissent comme en attente.
3. Vérifiez que le bucket `declaration-photos` existe et qu’il est privé.
4. Dans **Authentication → Users**, invitez le compte du personnel. Désactivez les inscriptions publiques. Ajoutez l’adresse du compte à `admin_allowlist` depuis **SQL Editor** :

   ```sql
   insert into public.admin_allowlist (email)
   values (lower(trim('adresse@exemple.sn')))
   on conflict (email) do nothing;
   ```

   Remplacez l’adresse d’exemple par celle du compte invité.
5. Depuis la racine du dépôt, lancez `supabase login --no-browser`, puis `supabase link --project-ref <project-ref>`. Après vérification de l’environnement ciblé, déployez la fonction avec `supabase functions deploy declarations --remote=<project-ref> --use-api`.

## 2. Protéger les codes de suivi

Les nouveaux dossiers utilisent deux valeurs aléatoires distinctes : un code de suivi et un code privé. La base conserve uniquement leurs empreintes HMAC. Le code privé est nécessaire pour consulter un dossier; le code de suivi seul n’y donne pas accès. L’administration affiche une référence publique qui ne permet pas d’ouvrir le dossier.

### Déploiement sur une base existante

Faites d’abord l’opération sur une base de test et sauvegardez la base avant la migration de production.

1. Dans **SQL Editor**, exécutez `migrations/20261221090000_add_tracking_fingerprints.sql`, puis `migrations/20261221100000_secure_declaration_creation.sql`.
2. Générez une clé aléatoire de 32 octets, écrite en 64 caractères hexadécimaux. Ajoutez-la comme secret `TRACKING_KEY` à la fonction Edge Supabase et comme variable `TRACKING_KEY` à Vercel. Utilisez une clé différente pour chaque environnement et gardez-la dans un gestionnaire de secrets.
3. Déployez le code sur Vercel et redéployez la fonction Edge `declarations`. Ces versions acceptent encore les anciens dossiers pendant la migration.
4. Exécutez `node scripts/backfill-tracking-keys.js` avec `DRY_RUN=1` (valeur par défaut). Pour écrire, configurez `DRY_RUN=0`, `PRODUCTION_PROJECT_REF` avec la référence réelle du projet de production et `CONFIRM_PROJECT_REF` avec la référence exacte du projet ciblé. Un projet différent de `PRODUCTION_PROJECT_REF` exige `MIGRATION_TARGET=test`; la production exige `MIGRATION_TARGET=production` et `CONFIRM_PRODUCTION_BACKFILL=BACKFILL_PRODUCTION_TRACKING_KEYS`.
5. Vérifiez que `select count(*) from public.declarations where tracking_key is null or access_secret_key is null;` renvoie `0`. Testez un nouveau dossier avec ses deux codes et un ancien dossier avec ses codes d’origine.
6. Après ces contrôles et une nouvelle sauvegarde, exécutez `migrations/20261221110000_clear_plaintext_tracking_codes.sql`. Cette étape efface les anciens codes en clair et leurs anciennes empreintes SHA/PBKDF2, puis retire l’ancienne fonction de création.

N’exécutez pas la dernière migration avant le déploiement des deux API et le remplissage de toutes les empreintes. Elle s’arrête si une ligne n’a pas les deux empreintes HMAC. Ne lancez pas le remplissage en écriture sur la production sans validation du projet cible et sauvegarde récente.

La fonction Edge Supabase et l’API Vercel utilisent le limiteur de tentatives de la base. Si Supabase est indisponible, les requêtes sont refusées.

## 3. Protection contre les abus

Les API Vercel et la fonction Edge utilisent la fonction `consume_declaration_rate_limit` de Supabase. L’adresse IP est hachée avant son enregistrement dans `declaration_rate_limits`. Les nouvelles déclarations sont limitées à 5 par heure et les vérifications de suivi à 60 par heure; les appels d’administration ont aussi des plafonds dédiés. Aucun compte Redis séparé n’est nécessaire.

## 4. Définir les informations de confidentialité

Avant d’activer l’enregistrement de données personnelles, faites valider par le responsable du service un avis clair précisant :

- le responsable du traitement et un moyen de le contacter ;
- les données enregistrées (coordonnées, déclaration et photos facultatives) et leur usage ;
- la durée de conservation et ce qui arrive aux sauvegardes ;
- les modalités de demande d’accès, de rectification ou de suppression ;
- l’hébergement du projet Supabase et tout transfert de données éventuel.

Traduisez l’avis en français, anglais et wolof. Ajoutez le même JSON sur une seule ligne comme secret Supabase Edge `DECLARATION_PRIVACY_NOTICES` et comme variable Vercel `DECLARATION_PRIVACY_NOTICES` :

```json
{"fr":"Avis français validé par le service","en":"Notice translated and validated by the service","wo":"Xibaar wu sarwiis bi tekki te nangu"}
```

Remplacez ces exemples par les avis complets validés par le service. Chaque avis doit faire au moins 80 caractères. Le site affiche l’avis avant la case de consentement. Les API Vercel et Supabase refusent les envois si l’avis ou la base n’est pas configuré.

## 5. Ajouter les variables Vercel

Dans **Vercel → Project → Settings → Environment Variables**, ajoutez ces variables pour chaque environnement utilisé :

| Variable | Valeur |
| --- | --- |
| `SUPABASE_URL` | URL du projet Supabase |
| `SUPABASE_ANON_KEY` | clé publique utilisée côté serveur pour la connexion du personnel |
| `SUPABASE_SERVICE_ROLE_KEY` | clé privée, uniquement dans les variables serveur Vercel |
| `TRACKING_KEY` | clé privée hexadécimale de 32 octets, identique à celle de la fonction Edge de cet environnement |
| `SUPABASE_ADMIN_EMAIL` | adresse exacte du compte du personnel autorisé; les installations antérieures peuvent garder `ADMIN_USER` |
| `SITE_ORIGIN` | origine exacte du site, par exemple `https://ibrahima-ndiaye.vercel.app` |
| `CRON_SECRET` | secret aléatoire utilisé par Vercel Cron |
| `DECLARATION_PRIVACY_NOTICES` | avis validés en JSON comme décrit ci-dessus |

Pour les installations antérieures, `URL_SUPABASE` peut remplacer `SUPABASE_URL`. Les nouvelles installations doivent utiliser les noms de variables indiqués ci-dessus.

N’ajoutez pas de barre oblique finale à `SITE_ORIGIN`. Redéployez Vercel après chaque changement de variable.

Le fichier [`../vercel.json`](../vercel.json) planifie la purge tous les jours à 02:00 UTC. Vérifiez dans **Cron Jobs** que la tâche s’exécute après le déploiement de production. Elle supprime les déclarations et leurs photos arrivées à échéance; indiquez dans l’avis la durée de rétention des sauvegardes du fournisseur après vérification.

## 6. Vérifier avant ouverture au public

- Ouvrez le site déployé et vérifiez que les boutons restent bloqués tant que l’API n’est pas configurée.
- Créez un dossier de test, conservez les deux codes, puis consultez-le dans **Suivre une déclaration**.
- Connectez-vous sur `/admin.html`, modifiez le statut et vérifiez que le client voit l’historique.
- Vérifiez les codes incorrects, le consentement, les photos, l’accès admin et la purge planifiée.
- Supprimez les données de test avant la mise en service.
