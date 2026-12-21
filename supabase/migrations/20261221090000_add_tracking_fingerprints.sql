begin;

alter table public.declarations
  add column if not exists tracking_key text;
alter table public.declarations
  add column if not exists access_secret_key text;
alter table public.declarations
  alter column tracking_code drop not null;
alter table public.declarations
  alter column access_secret_hash drop not null;

create unique index if not exists declarations_tracking_key_uidx
  on public.declarations (tracking_key)
  where tracking_key is not null;

alter table public.declarations
  drop constraint if exists declarations_tracking_key_format_check;
alter table public.declarations
  add constraint declarations_tracking_key_format_check
  check (tracking_key is null or tracking_key ~ '^[0-9a-f]{64}$');
alter table public.declarations
  drop constraint if exists declarations_access_secret_key_format_check;
alter table public.declarations
  add constraint declarations_access_secret_key_format_check
  check (access_secret_key is null or access_secret_key ~ '^[0-9a-f]{64}$');

comment on column public.declarations.tracking_key is
  'HMAC-SHA-256 fingerprint of the normalized tracking code; never store the code here.';
comment on column public.declarations.access_secret_key is
  'HMAC-SHA-256 fingerprint of the private code for declarations created after the secure API rollout.';

commit;
