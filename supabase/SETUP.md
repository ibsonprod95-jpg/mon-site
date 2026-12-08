
# Configurer le suivi des déclarations

Le suivi reste désactivé tant que Supabase, Upstash Redis et les informations de confidentialité ne sont pas configurés. Ne publiez jamais de clé privée, notamment `service_role`, dans le site, dans GitHub ou dans une conversation.

## 1. Créer la base et le stockage privé

1. Créez un projet Supabase et gardez son URL et ses clés dans un gestionnaire sécurisé.
2. Dans **SQL Editor**, exécutez le contenu de [`schema.sql`](./schema.sql) pour une nouvelle base. Pour une base déjà créée, exécutez les migrations manquantes dans l’ordre, puis [`20261106000000_add_admin_allowlist_and_rate_limit.sql`](./migrations/20261106000000_add_admin_allowlist_and_rate_limit.sql) et [`20261109000000_add_admin_delete_rate_limit.sql`](./migrations/20261109000000_add_admin_delete_rate_limit.sql). Cette dernière autorise le limiteur de requêtes à traiter les suppressions demandées depuis l’espace admin.
3. Après chaque mise à jour du code de la fonction, redéployez-la avec `supabase functions deploy declarations` depuis le projet lié au bon projet Supabase.
4. Vérifiez que le bucket `declaration-photos` existe et qu’il est privé.
5. Dans **Authentication → Users**, utilisez **Add user → Send invitation** pour inviter le compte du personnel. Le destinataire ouvre l’invitation pour confirmer son compte. Si le lien ne revient pas sur la page d’administration, il ouvre [`../admin.html`](../admin.html), choisit **Mot de passe oublié ?**, puis suit le lien de réinitialisation pour définir son mot de passe. Désactivez les inscriptions publiques.
6. Ajoutez l’adresse exacte du compte à la liste d’autorisation depuis **SQL Editor** :

   ```sql
   insert into public.admin_allowlist (email)
   values (lower(trim('adresse@exemple.sn')))
   on conflict (email) do nothing;
   ```

   Remplacez l’adresse d’exemple par celle du compte invité. Sans cette autorisation, la connexion à [`../admin.html`](../admin.html) sera refusée, même si le compte existe dans **Authentication**.

Le navigateur public n’accède jamais directement aux tables ni au bucket. Les fonctions serveur utilisent la clé privée uniquement côté serveur ; les photos sont consultables à l’aide de liens temporaires après vérification des codes ou de la session du personnel. La fonction Supabase utilise le limiteur créé par le schéma ; l’API Vercel utilise Upstash Redis. Si le limiteur du service concerné n’est pas disponible, les requêtes sont refusées.

## 2. Configurer la protection contre les abus

1. Créez une base Redis dans Upstash et activez son API REST en HTTPS.
2. Gardez son URL REST et son jeton privé dans un gestionnaire sécurisé.
3. Vercel limitera notamment les nouvelles déclarations à 5 par heure par adresse IP et les vérifications de suivi à 60 par heure. L’application hache l’adresse pour limiter le stockage des données techniques.

## 3. Définir les informations de confidentialité

Avant d’activer l’enregistrement de données personnelles, faites valider par le responsable du service un avis clair précisant au minimum :

- le responsable du traitement et un moyen de le contacter ;
- les données enregistrées (coordonnées, déclaration et photos facultatives) et leur usage ;
- la durée de conservation (les dossiers actifs et photos sont purgés quotidiennement au bout d’un mois) et ce qui arrive aux sauvegardes ;
- les modalités de demande d’accès, de rectification ou de suppression ;
- l’hébergement du projet Supabase et tout transfert de données éventuel.

Traduisez l’avis en français, anglais et wolof. Ajoutez-le à Vercel sous la variable `DECLARATION_PRIVACY_NOTICES`, au format JSON sur une seule ligne :

```json
{"fr":"Avis français validé par le service","en":"Notice translated and validated by the service","wo":"Xibaar wu sarwiis bi tekki te nangu"}
```

Remplacez les trois exemples par les avis complets et exacts, pas par ce texte d’exemple. Chaque avis doit faire au moins 80 caractères. L’application les affiche avant la case de consentement et ne permet pas l’envoi ou le suivi si l’avis ou la base n’est pas configuré.

## 4. Ajouter les variables Vercel

Dans **Vercel → Project → Settings → Environment Variables**, ajoutez ces variables pour chaque environnement utilisé :

| Variable | Valeur |
| --- | --- |
| `SUPABASE_URL` | URL du projet Supabase |
| `SUPABASE_ANON_KEY` | clé publique `anon`/publishable, utilisée uniquement côté serveur pour la connexion du personnel |
| `SUPABASE_SERVICE_ROLE_KEY` | clé privée `service_role`/secret ; uniquement dans les variables serveur Vercel |
| `SUPABASE_ADMIN_EMAIL` | adresse exacte du compte du personnel autorisé |
| `SITE_ORIGIN` | origine exacte du site, par exemple `https://ibrahima-ndiaye.vercel.app` |
| `CRON_SECRET` | secret aléatoire privé utilisé par Vercel Cron pour autoriser la purge quotidienne |
| `UPSTASH_REDIS_REST_URL` | URL HTTPS de l’API REST de votre base Upstash |
| `UPSTASH_REDIS_REST_TOKEN` | jeton privé de l’API REST Upstash |
| `DECLARATION_PRIVACY_NOTICES` | avis validés en JSON comme décrit ci-dessus |

N’ajoutez pas de barre oblique finale à `SITE_ORIGIN`. Après chaque changement de variable, redéployez le projet.

Le fichier [`../vercel.json`](../vercel.json) planifie la purge tous les jours à 02:00 UTC. Configurez `CRON_SECRET` dans les variables serveur de Vercel et vérifiez dans le tableau de bord **Cron Jobs** que le travail s’exécute après le déploiement de production. Il supprime les anciennes photos du bucket privé et les lignes de déclaration (avec leur historique). Les sauvegardes du fournisseur peuvent avoir une durée distincte : indiquez-la dans l’avis de confidentialité après vérification des paramètres de votre projet Supabase.

La purge nécessite uniquement `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` et `CRON_SECRET`. Elle peut ainsi continuer à supprimer les dossiers arrivés à échéance même si Upstash ou l’avis de confidentialité est temporairement mal configuré. L’envoi et le suivi restent, eux, désactivés tant que toute la configuration n’est pas valide.

## 5. Vérifier avant ouverture au public

- Ouvrez le site déployé : les boutons de suivi restent désactivés tant que l’API ne confirme pas la configuration.
- Créez un dossier de test, conservez les deux codes, puis consultez-le dans la rubrique **Suivre une déclaration**.
- Connectez-vous sur `/admin.html` avec le compte autorisé, modifiez le statut et vérifiez que le client voit l’historique.
- Testez les deux photos, les codes erronés, le refus du consentement et les comptes de personnel non autorisés.
- Vérifiez les journaux Vercel du travail quotidien de purge et supprimez les données de test avant la mise en service.
# Configurer le suivi des déclarations

Le suivi reste désactivé tant que Supabase, Upstash Redis et les informations de confidentialité ne sont pas configurés. Ne publiez jamais de clé privée, notamment `service_role`, dans le site, dans GitHub ou dans une conversation.

## 1. Créer la base et le stockage privé

1. Créez un projet Supabase et gardez son URL et ses clés dans un gestionnaire sécurisé.
2. Dans **SQL Editor**, exécutez le contenu de [`schema.sql`](./schema.sql).
   Si le schéma a déjà été installé, exécutez aussi les migrations [`20261028_add_terminus_guediawaye.sql`](./migrations/20261028_add_terminus_guediawaye.sql), [`20261028_add_lost_time_slot.sql`](./migrations/20261028_add_lost_time_slot.sql), [`20261207000000_allow_exact_lost_time.sql`](./migrations/20261207000000_allow_exact_lost_time.sql) et [`20261207010000_allow_custom_lost_location.sql`](./migrations/20261207010000_allow_custom_lost_location.sql) pour appliquer les changements correspondants.
   Après une mise à jour de `supabase/functions/declarations/index.ts`, redéployez la fonction Edge `declarations`.
3. Vérifiez que le bucket `declaration-photos` existe et qu’il est privé.
4. Dans **Authentication**, créez le compte du personnel qui administrera les déclarations. Désactivez les inscriptions publiques et n’autorisez que les comptes du service.

### Déployer avec le CLI

1. À la racine du dépôt, lancez `supabase login --no-browser` et saisissez un jeton d’accès personnel uniquement dans l’invite locale. Le CLI le conserve dans le trousseau du système.
2. Vérifiez l’accès avec `supabase projects list`, puis liez le projet avec `supabase link --project-ref <project-ref>`.
3. Comparez l’historique avec `supabase migration list --remote`, puis prévisualisez avec `supabase db push --dry-run --remote`. N’appliquez pas `db push` si d’anciennes migrations déjà présentes dans la base apparaissent comme en attente : réconciliez d’abord l’historique après avoir vérifié le schéma distant.
4. Une fois les migrations validées, lancez `supabase db push --remote`, puis `supabase functions deploy declarations --remote=<project-ref> --use-api`.

Le navigateur public n’accède jamais directement aux tables ni au bucket. Les fonctions Vercel utilisent la clé privée côté serveur ; les photos sont consultables à l’aide de liens temporaires après vérification des codes ou de la session du personnel. Upstash Redis applique des limites horaires aux envois, aux consultations et aux actions du personnel ; si sa protection n’est pas disponible, l’API refuse les requêtes.

## 2. Configurer la protection contre les abus

1. Créez une base Redis dans Upstash et activez son API REST en HTTPS.
2. Gardez son URL REST et son jeton privé dans un gestionnaire sécurisé.
3. Vercel limitera notamment les nouvelles déclarations à 5 par heure par adresse IP et les vérifications de suivi à 60 par heure. L’application hache l’adresse pour limiter le stockage des données techniques.

## 3. Définir les informations de confidentialité

Avant d’activer l’enregistrement de données personnelles, faites valider par le responsable du service un avis clair précisant au minimum :

- le responsable du traitement et un moyen de le contacter ;
- les données enregistrées (coordonnées, déclaration et photos facultatives) et leur usage ;
- la durée de conservation (les dossiers actifs et photos sont purgés quotidiennement au bout d’un mois) et ce qui arrive aux sauvegardes ;
- les modalités de demande d’accès, de rectification ou de suppression ;
- l’hébergement du projet Supabase et tout transfert de données éventuel.

Traduisez l’avis en français, anglais et wolof. Ajoutez-le à Vercel sous la variable `DECLARATION_PRIVACY_NOTICES`, au format JSON sur une seule ligne :

```json
{"fr":"Avis français validé par le service","en":"Notice translated and validated by the service","wo":"Xibaar wu sarwiis bi tekki te nangu"}
```

Remplacez les trois exemples par les avis complets et exacts, pas par ce texte d’exemple. Chaque avis doit faire au moins 80 caractères. L’application les affiche avant la case de consentement et ne permet pas l’envoi ou le suivi si l’avis ou la base n’est pas configuré.

## 4. Ajouter les variables Vercel

Dans **Vercel → Project → Settings → Environment Variables**, ajoutez ces variables pour chaque environnement utilisé :

| Variable | Valeur |
| --- | --- |
| `SUPABASE_URL` | URL du projet Supabase |
| `SUPABASE_ANON_KEY` | clé publique `anon`/publishable, utilisée uniquement côté serveur pour la connexion du personnel |
| `SUPABASE_SERVICE_ROLE_KEY` | clé privée `service_role`/secret ; uniquement dans les variables serveur Vercel |
| `SUPABASE_ADMIN_EMAIL` | adresse exacte du compte du personnel autorisé |
| `SITE_ORIGIN` | origine exacte du site, par exemple `https://ibrahima-ndiaye.vercel.app` |
| `CRON_SECRET` | secret aléatoire privé utilisé par Vercel Cron pour autoriser la purge quotidienne |
| `UPSTASH_REDIS_REST_URL` | URL HTTPS de l’API REST de votre base Upstash |
| `UPSTASH_REDIS_REST_TOKEN` | jeton privé de l’API REST Upstash |
| `DECLARATION_PRIVACY_NOTICES` | avis validés en JSON comme décrit ci-dessus |

N’ajoutez pas de barre oblique finale à `SITE_ORIGIN`. Après chaque changement de variable, redéployez le projet.

Le fichier [`../vercel.json`](../vercel.json) planifie la purge tous les jours à 02:00 UTC. Configurez `CRON_SECRET` dans les variables serveur de Vercel et vérifiez dans le tableau de bord **Cron Jobs** que le travail s’exécute après le déploiement de production. Il supprime les anciennes photos du bucket privé et les lignes de déclaration (avec leur historique). Les sauvegardes du fournisseur peuvent avoir une durée distincte : indiquez-la dans l’avis de confidentialité après vérification des paramètres de votre projet Supabase.

La purge nécessite uniquement `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` et `CRON_SECRET`. Elle peut ainsi continuer à supprimer les dossiers arrivés à échéance même si Upstash ou l’avis de confidentialité est temporairement mal configuré. L’envoi et le suivi restent, eux, désactivés tant que toute la configuration n’est pas valide.

## 5. Vérifier avant ouverture au public

- Ouvrez le site déployé : les boutons de suivi restent désactivés tant que l’API ne confirme pas la configuration.
- Créez un dossier de test, conservez les deux codes, puis consultez-le dans la rubrique **Suivre une déclaration**.
- Connectez-vous sur `/admin.html` avec le compte autorisé, modifiez le statut et vérifiez que le client voit l’historique.
- Testez les deux photos, les codes erronés, le refus du consentement et les comptes de personnel non autorisés.
- Vérifiez les journaux Vercel du travail quotidien de purge et supprimez les données de test avant la mise en service.
