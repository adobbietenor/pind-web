-- F10 (A19, the tab bar; Build 23 walk): an unread count on every chat row, and the tab's dot,
-- for the 1-on-1 too.
--
-- Since build 23 a 1-on-1's chat is the pair's connection chat (connection_messages,
-- 20261116185711), but my_chats still read a 1-on-1's last line and unread count from
-- crew_messages, where nothing is written any more: its row said "no messages yet" and 0
-- unread whatever had been said. Now a 1-on-1 row reads its pair's chat: my live connection
-- with the other person through public.connection_with (exactly what the chat screen opens),
-- its last line from connection_messages, and what came after my seen time
-- (private.my_seen_in_connection, the time connection_seen marks as the chat is read). It
-- also hands back the connection's id, so the row opens the chat directly.
--
-- **Who can see what does not change.** my_chats stays SECURITY INVOKER: connection_messages
-- is read as the person under connection_messages_read_pair (only its two, neither blocked,
-- neither hidden), and connection_with returns only a connection that is live for them. A
-- squad's and a room's rows are exactly 20261030211111's. P320 proves both sides.

create or replace function public.my_chats() returns jsonb
language sql stable security invoker set search_path = '' as $$
  with me as (
    select private.me() as id
  ),
  ev as (
    select p.gathering_id, p.open_to_meeting, g.slug, g.name, g.starts_at, g.ends_at, g.withdrawn_at,
           public.effective_end(g) as ends_eff, v.name as venue, c.timezone,
           now() >= public.effective_end(g) as past,
           now() < public.effective_end(g) + interval '24 hours' + interval '30 days' as chats_kept
    from public.pins p
    join public.gatherings g on g.id = p.gathering_id
    left join public.venues v on v.id = g.venue_id
    left join public.cities c on c.slug = v.city
    where p.person_id = (select id from me) and g.slug is not null
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'gathering_id', ev.gathering_id,
    'slug', ev.slug,
    'name', ev.name,
    'venue', ev.venue,
    'timezone', ev.timezone,
    'starts_at', ev.starts_at,
    'ends_at', ev.ends_at,
    'ends_eff', ev.ends_eff,
    'withdrawn', ev.withdrawn_at is not null,
    'open_to_meeting', ev.open_to_meeting,
    'after', case when ev.past then public.after_state(ev.gathering_id) end,
    -- "Everyone going": my rooms here (the general one, and the women-only one if I am in it).
    'rooms', case when ev.chats_kept then coalesce((
      select jsonb_agg(jsonb_build_object(
        'room_id', r.room_id, 'number', r.number, 'women_only', r.women_only, 'members', r.members, 'open', r.open,
        'last', (
          select jsonb_build_object('body', m.body, 'at', m.created_at, 'author_id', m.author_id,
                                    'mine', m.author_id = (select id from me),
                                    'author', (select pe.first_name from public.people pe where pe.id = m.author_id))
          from public.room_messages m where m.room_id = r.room_id order by m.created_at desc limit 1
        ),
        'unread', (
          select count(*) from (
            select 1 from public.room_messages m
            where m.room_id = r.room_id
              and m.created_at > (select coalesce(private.my_seen_in_room(r.room_id), '-infinity'::timestamptz))
              and m.author_id <> (select id from me)
            limit 100
          ) u
        )
      ) order by r.women_only)
      from public.my_rooms(ev.gathering_id) r
    ), '[]'::jsonb) else '[]'::jsonb end,
    -- My squad and my 1-on-1 plan here (a call-off is no chat).
    'crews', case when ev.chats_kept then coalesce((
      select jsonb_agg(jsonb_build_object(
        'crew_id', cr.id, 'kind', cr.kind, 'name', cr.name, 'legacy', cr.legacy, 'state', cr.state,
        'meet_at', cr.meet_at,
        'spot', (select sp.name from public.meeting_spots sp where sp.id = cr.spot_id),
        'partner', case when cr.kind = 'solo' then (
          select pe.first_name from public.crew_members o join public.people pe on pe.id = o.person_id
          where o.crew_id = cr.id and o.person_id <> (select id from me) limit 1
        ) end,
        -- What kind of chat it is, at a glance (UI pass 1, round 3): how many are in it (seats, as squads() counts them), and
        -- the faces of up to three of the others, read as me like the chat itself reads them.
        'members', (select coalesce(sum(o.seats), 0) from public.crew_members o where o.crew_id = cr.id and o.left_at is null),
        'faces', coalesce((
          select jsonb_agg(jsonb_build_object('person_id', f.id, 'first_name', f.first_name, 'photo_path', f.photo_path) order by f.joined_at)
          from (
            select pe.id, pe.first_name, pe.photo_path, o.joined_at
            from public.crew_members o join public.people pe on pe.id = o.person_id
            where o.crew_id = cr.id and o.left_at is null and o.person_id <> (select id from me)
            order by o.joined_at limit 3
          ) f
        ), '[]'::jsonb),
        'connection_id', pair.id,
        'last', case when pair.id is not null then (
          select jsonb_build_object('body', m.body, 'at', m.created_at, 'author_id', m.author_id,
                                    'mine', m.author_id = (select id from me),
                                    'author', (select pe.first_name from public.people pe where pe.id = m.author_id))
          from public.connection_messages m where m.connection_id = pair.id order by m.created_at desc limit 1
        ) else (
          select jsonb_build_object('body', m.body, 'at', m.created_at, 'author_id', m.author_id,
                                    'mine', m.author_id = (select id from me),
                                    'author', (select pe.first_name from public.people pe where pe.id = m.author_id))
          from public.crew_messages m where m.crew_id = cr.id and m.kind = 'user' order by m.created_at desc limit 1
        ) end,
        'unread', case when pair.id is not null then (
          select count(*) from (
            select 1 from public.connection_messages m
            where m.connection_id = pair.id
              and m.created_at > (select coalesce(private.my_seen_in_connection(pair.id), '-infinity'::timestamptz))
              and m.author_id <> (select id from me)
            limit 100
          ) u
        ) else (
          select count(*) from (
            select 1 from public.crew_messages m
            where m.crew_id = cr.id
              and m.created_at > (select coalesce(private.my_seen_in_crew(cr.id), '-infinity'::timestamptz))
              and m.kind = 'user' and m.author_id is distinct from (select id from me)
            limit 100
          ) u
        ) end
      ) order by cr.kind)
      from public.crew_members cm join public.crews cr on cr.id = cm.crew_id
      -- F10: a 1-on-1's chat is the pair's connection chat since build 23 (connection_messages):
      -- my live connection with the other person, read through connection_with, as the chat does.
      left join lateral (
        select public.connection_with(o.person_id) as id
        from public.crew_members o
        where o.crew_id = cr.id and o.person_id <> (select id from me)
        limit 1
      ) pair on cr.kind = 'solo'
      where cm.person_id = (select id from me) and cm.gathering_id = ev.gathering_id and cm.left_at is null
        and cr.state <> 'dissolved'
    ), '[]'::jsonb) else '[]'::jsonb end,
    -- Squads I could join and haven't: what squads() lists to me, before the night ends.
    'open_squads', case when not ev.past and ev.withdrawn_at is null then coalesce((
      select jsonb_agg(jsonb_build_object(
        'crew_id', s.crew_id, 'name', s.name, 'women_only', s.women_only, 'spot', s.spot,
        'meet_at', s.meet_at, 'seats', s.seats, 'full', s.is_full
      ) order by s.is_full, s.meet_at)
      from public.squads(ev.gathering_id) s
      where not exists (
        select 1 from public.crew_members cm
        where cm.crew_id = s.crew_id and cm.person_id = (select id from me) and cm.left_at is null
      )
    ), '[]'::jsonb) else '[]'::jsonb end
  ) order by ev.starts_at), '[]'::jsonb)
  from ev;
$$;
