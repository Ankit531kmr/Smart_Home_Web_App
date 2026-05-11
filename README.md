# Smart Home Dashboard

This is a full-stack college project using:

- HTML
- CSS
- Vanilla JavaScript
- Supabase Auth
- Supabase Database
- Supabase Realtime

## Files

- `index.html` login and signup
- `dashboard.html` main application
- `css/styles.css` shared UI styling
- `js/supabaseClient.js` Supabase connection
- `js/auth.js` authentication flow
- `js/dashboard.js` dashboard logic
- `supabase-schema.sql` tables, RLS, and realtime setup

## Setup Steps

1. Create a Supabase project.
2. Open `js/supabaseClient.js` and replace:
   - `YOUR_PROJECT_ID`
   - `YOUR_SUPABASE_ANON_KEY`
3. Run `supabase-schema.sql` inside the Supabase SQL Editor.
4. In Supabase Auth settings, make sure email/password sign-in is enabled.
5. Open `index.html` with a local server such as VS Code Live Server.

## How the app works

- Users sign up or sign in with email and password.
- After login they are redirected to `dashboard.html`.
- Rooms and devices are stored in Supabase tables.
- Realtime subscriptions refresh the UI when devices or rooms change.
- Dark mode is stored in localStorage.
- Profile name and image are stored in Supabase Auth user metadata.

## Sample queries

```sql
select * from public.rooms where user_id = auth.uid();
select * from public.devices where user_id = auth.uid();
insert into public.rooms (user_id, name) values (auth.uid(), 'Bedroom');
update public.devices set status = true where id = 'device-uuid' and user_id = auth.uid();
delete from public.devices where id = 'device-uuid' and user_id = auth.uid();
```

## Notes

- The dashboard uses simulated energy data, so no hardware is required.
- If your Supabase project asks for email confirmation, users must verify their email before logging in.
