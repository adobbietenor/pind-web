-- F11 (Build 23 walk): the copy rules reach the messages the database writes. "pin'd" in
-- lower case (only the legal operator line keeps "Pin'd"), and no em dashes.
--
-- Five functions, each copied verbatim from its newest definition, with only the words of a
-- message changed. Nothing about who is told, when, or what is allowed moves:
--   private.notify_room_open          (A18 #1/#5 pushes)  "... too. Say hi", "... is open. Say hi"
--   private.notify_group_change       (the day-of push)   "...: find your group at ... Tap when you're there"
--   private.notify_connection_invite  (A18 #7)            "Ivy's going to X. Want to come?"
--   private.people_private_19_plus    (Q41's refusal)     "pin'd is for people aged 19 and over."
--   private.pins_frozen_when_unpublished                  "... no longer on pin'd, so your pin cannot change. You can still remove it."
-- The app recognises the last one case-insensitively (solo.ts), so either spelling reads.
-- The P-cases that read these bodies are updated with it.

-- notify_room_open: from 20261006230942_m3_3_review_hidden_and_seed_people.sql
create or replace function private.notify_room_open() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_count integer;
  v_women boolean;
  v_needed integer;
  v_name text;
  v_body text;
begin
  if new.left_at is not null or (tg_op = 'UPDATE' and old.left_at is null) then
    return new;
  end if;
  if exists (select 1 from public.people p where p.id = new.person_id and p.hidden_at is not null) then
    return new;
  end if;
  select r.women_only into v_women from public.rooms r where r.id = new.room_id;
  select count(*) into v_count from public.room_members m where m.room_id = new.room_id and m.left_at is null;
  v_needed := case when v_women then 3 else 2 end;
  if v_count <> v_needed then
    return new;
  end if;
  select p.first_name into v_name from public.people p where p.id = new.person_id;
  v_body := case when v_women
    then 'The women-only room for ' || private.gathering_name(new.gathering_id) || ' is open. Say hi'
    else v_name || '''s going to ' || private.gathering_name(new.gathering_id) || ' too. Say hi' end;
  insert into public.notifications (person_id, kind, gathering_id, room_id, title, body, path)
  select m.person_id, 'room_open', new.gathering_id, new.room_id,
         private.gathering_name(new.gathering_id), v_body, private.crowd_path(new.gathering_id)
  from public.room_members m
  join public.people them on them.id = m.person_id
  where m.room_id = new.room_id and m.left_at is null and m.person_id <> new.person_id
    and them.hidden_at is null
    and not private.blocked_between(m.person_id, new.person_id)
    and private.wants(m.person_id, 'room_open')
  on conflict do nothing;
  return new;
end;
$$;

-- notify_group_change: from 20261015004343_m3_7_squads.sql
create or replace function private.notify_group_change() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_body text;
  v_spot text;
  v_kind public.notification_kind := 'plan_status';
  v_path text := private.crowd_path(new.gathering_id);
  v_tz text := private.gathering_tz(new.gathering_id);
  v_when text;
  r record;
  v_other_id uuid;
  v_other_crew uuid;
begin
  if new.state = old.state then
    return new;
  end if;
  if new.kind = 'solo' and new.state <> 'live' then
    return new;
  end if;
  -- A squad speaks only when it goes live (the day-of push). It is born with its plan, and
  -- it dissolves when its last person leaves — there is nobody to tell — or with the
  -- gathering, which tells through gatherings_notify_withdrawn (M3.7).
  if new.kind = 'crew' and not new.legacy and new.state <> 'live' then
    return new;
  end if;
  select s.name into v_spot from public.meeting_spots s where s.id = new.spot_id;
  if new.state = 'dissolved' then
    v_body := 'Not enough people joined your group for ' || private.gathering_name(new.gathering_id)
      || ', so it''s closed. You''re all still in the room.';
  elsif new.state = 'spot_set' then
    v_body := 'Your group for ' || private.gathering_name(new.gathering_id) || ' meets '
      || case when v_spot is null then 'at the start' else 'at ' || v_spot end || '.';
  elsif new.state = 'live' then
    v_kind := 'day_of';
    v_when := case when extract(hour from (select g.starts_at from public.gatherings g where g.id = new.gathering_id) at time zone v_tz) >= 17
                   then 'Tonight' else 'Today' end;
    for r in
      select m.person_id from public.crew_members m join public.people p on p.id = m.person_id
      where m.crew_id = new.id and m.left_at is null and p.hidden_at is null and private.wants(m.person_id, 'day_of')
    loop
      v_other_id := null;
      v_other_crew := null;
      select n.id, n.crew_id into v_other_id, v_other_crew from public.notifications n
      where n.person_id = r.person_id and n.gathering_id = new.gathering_id and n.kind = 'day_of'
        and n.sent_at is null and n.crew_id is distinct from new.id
      limit 1;
      if v_other_id is not null then
        update public.notifications n
        set body = v_when || ': ' || (
              select string_agg(private.day_of_part(c.id), ', and ' order by c.meet_at, c.kind)
              from public.crews c where c.id in (new.id, v_other_crew)
            ) || '. Tap when you''re there',
            path = private.crowd_path(new.gathering_id)
        where n.id = v_other_id;
      else
        insert into public.notifications (person_id, kind, gathering_id, crew_id, title, body, path)
        values (r.person_id, 'day_of', new.gathering_id, new.id, private.gathering_name(new.gathering_id),
                v_when || ': ' || case when v_spot is null and new.kind = 'crew' then 'find your group at the start'
                                       else private.day_of_part(new.id) end || '. Tap when you''re there',
                '/group/' || new.id)
        on conflict do nothing;
      end if;
    end loop;
    return new;
  else
    return new;
  end if;
  -- Everyone who was in it at that moment (a dissolve releases people in the same run,
  -- so members who left at or after the change are included).
  insert into public.notifications (person_id, kind, gathering_id, crew_id, title, body, path)
  select m.person_id, v_kind, new.gathering_id, new.id,
         private.gathering_name(new.gathering_id), v_body, v_path
  from public.crew_members m
  join public.people p on p.id = m.person_id
  where m.crew_id = new.id
    and (m.left_at is null or (new.state = 'dissolved' and m.left_at >= now() - interval '1 minute'))
    and p.hidden_at is null
    and private.wants(m.person_id, v_kind)
  on conflict do nothing;
  return new;
end;
$$;

-- notify_connection_invite: from 20260929031538_m3_3_after_the_night.sql
create or replace function private.notify_connection_invite() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.notifications (person_id, kind, gathering_id, title, body, path)
  select new.to_person, 'invite', new.gathering_id, private.gathering_name(new.gathering_id),
         f.first_name || '''s going to ' || private.gathering_name(new.gathering_id) || '. Want to come?',
         private.crowd_path(new.gathering_id)
  from public.people f
  where f.id = new.from_person and private.wants(new.to_person, 'invite');
  return new;
end;
$$;

-- people_private_19_plus: from 20261010225518_m4_2_q41_under_19_refused.sql
create or replace function private.people_private_19_plus() returns trigger
language plpgsql set search_path = '' as $$
declare
  v_this_year integer := extract(year from (now() at time zone 'America/Toronto'))::integer;
begin
  if new.birth_year is not null and new.birth_year > v_this_year - 19 then
    raise exception 'pin''d is for people aged 19 and over.'
      using errcode = 'check_violation', hint = 'h8_under_19';
  end if;
  if tg_op = 'INSERT' then
    new.age_attested_at := now();
  end if;
  return new;
end;
$$;

-- pins_frozen_when_unpublished: from 20261014190621_m3_4_solo_visibility.sql
create or replace function private.pins_frozen_when_unpublished() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(auth.role(), '') = 'authenticated'
     and not private.is_published(new.gathering_id)
     and (new.party_total is distinct from old.party_total
          or (new.open_to_meeting and not old.open_to_meeting)
          or (new.solo_opt_in and not old.solo_opt_in))
  then
    raise exception 'This gathering is no longer on pin''d, so your pin cannot change. You can still remove it.'
      using errcode = 'check_violation', hint = 'q43_pin_frozen';
  end if;
  return new;
end;
$$;
