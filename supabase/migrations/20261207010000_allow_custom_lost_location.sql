alter table public.declarations
  drop constraint if exists declarations_lost_location_check;

alter table public.declarations
  add constraint declarations_lost_location_check
  check (char_length(btrim(lost_location)) between 1 and 120);
