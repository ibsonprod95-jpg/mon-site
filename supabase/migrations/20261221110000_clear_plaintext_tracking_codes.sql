begin;

lock table public.declarations in access exclusive mode;

do $$
begin
  if exists (
    select 1
    from public.declarations
    where tracking_key is null or access_secret_key is null
  ) then
    raise exception 'Stop: at least one declaration has a missing code fingerprint';
  end if;
end;
$$;

update public.declarations
set tracking_code = null,
    access_secret_hash = null
where tracking_code is not null or access_secret_hash is not null;

do $$
begin
  if exists (
    select 1 from public.declarations
    where tracking_code is not null or access_secret_hash is not null
  ) then
    raise exception 'Stop: plaintext tracking codes or legacy access hashes remain';
  end if;
end;
$$;

-- Retire the legacy RPC after both server endpoints use create_lost_declaration_secure.
drop function if exists public.create_lost_declaration(
  uuid, text, text, text, text, text, text, text, date, text, text, text, text
);
drop function if exists public.create_lost_declaration(
  uuid, text, text, text, text, text, text, text, date, text, text, text, text, text, text
);
drop function if exists public.create_lost_declaration(
  uuid, text, text, text, text, text, text, text, date, text, text, text, text, text, text, text
);

commit;
