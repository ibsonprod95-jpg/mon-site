alter table public.declarations
  drop constraint if exists declarations_lost_time_slot_check;

alter table public.declarations
  add constraint declarations_lost_time_slot_check
  check (
    lost_time_slot is null
    or lost_time_slot in ('07h00 – 15h00', '15h00 – 23h00', '23h00 – 07h00')
    or lost_time_slot ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
  );
