begin;

create or replace function public.create_lost_declaration_secure(
  p_id uuid,
  p_tracking_key text,
  p_access_secret_key text,
  p_owner_name text,
  p_phone text,
  p_description text,
  p_color text,
  p_lost_location text,
  p_lost_date date,
  p_lost_time_slot text,
  p_bus_number text,
  p_photo_path text,
  p_ticket_path text,
  p_declaration_type text,
  p_taken_description text,
  p_taken_photo_path text
) returns public.declarations
language plpgsql
security invoker
set search_path = ''
as $$
declare
  created public.declarations;
begin
  if p_tracking_key is null or p_tracking_key !~ '^[0-9a-f]{64}$'
     or p_access_secret_key is null or p_access_secret_key !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid declaration code fingerprints';
  end if;

  insert into public.declarations (
    id, tracking_key, access_secret_key, owner_name, phone, description,
    color, lost_location, lost_date, lost_time_slot, bus_number, photo_path, ticket_path,
    declaration_type, taken_description, taken_photo_path
  ) values (
    p_id, p_tracking_key, p_access_secret_key, p_owner_name, p_phone,
    p_description, p_color, p_lost_location, p_lost_date, p_lost_time_slot, p_bus_number,
    p_photo_path, p_ticket_path, p_declaration_type, p_taken_description, p_taken_photo_path
  )
  returning * into created;

  insert into public.declaration_status_history (declaration_id, status)
  values (created.id, created.status);

  return created;
end;
$$;

revoke all on function public.create_lost_declaration_secure(
  uuid, text, text, text, text, text, text, text, date, text, text, text, text, text, text, text
) from public, anon, authenticated;
grant execute on function public.create_lost_declaration_secure(
  uuid, text, text, text, text, text, text, text, date, text, text, text, text, text, text, text
) to service_role;

commit;
