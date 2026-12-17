create or replace function public.is_esmi_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.esmi_admins as admin
    join auth.users as auth_user
      on auth_user.id = admin.user_id
    where admin.user_id = (select auth.uid())
      and admin.active
      and lower(auth_user.email) = 'esmi.excelcare@gmail.com'
  );
$function$;

revoke all privileges on function public.is_esmi_admin()
  from public, anon, authenticated;
grant execute on function public.is_esmi_admin() to authenticated;
