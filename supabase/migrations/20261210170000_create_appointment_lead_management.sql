create table public.esmi_admins (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  email text not null
    check (lower(btrim(email)) = 'esmi.excelcare@gmail.com'),
  display_name text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.appointment_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  email text,
  phone text not null check (btrim(phone) <> ''),
  department text check (
    department is null
    or department in (
      'Sports injury',
      'Hip',
      'Knee',
      'Shoulder',
      'Hand & Wrist',
      'Foot & Ankle',
      'Physiotherapy',
      'Rehabilitation'
    )
  ),
  preferred_doctor_name text,
  preferred_date date,
  preferred_time_window text check (
    preferred_time_window is null
    or preferred_time_window in (
      '09:00 AM - 11:00 AM',
      '11:00 AM - 01:00 PM',
      '01:00 PM - 03:00 PM',
      '03:00 PM - 05:00 PM',
      'Earliest available'
    )
  ),
  message text,
  lead_source text check (
    lead_source is null
    or lead_source in (
      'Referral',
      'Instagram',
      'Facebook',
      'YouTube',
      'LinkedIn',
      'Google Search',
      'Website Direct',
      'Walk-in',
      'Other'
    )
  ),
  consent_to_contact boolean not null default false,
  privacy_policy_version text,
  consented_at timestamptz,
  consent_text text,
  status text not null default 'new'
    check (status in (
      'new',
      'contacted',
      'scheduled',
      'confirmed',
      'cancelled',
      'completed',
      'closed'
    )),
  staff_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null,
  deleted_at timestamptz,
  deleted_by uuid references auth.users (id) on delete set null,
  constraint appointment_leads_consent_required
    check (consent_to_contact and consented_at is not null)
);

create table public.appointment_lead_audit (
  id bigint generated always as identity primary key,
  lead_id uuid not null references public.appointment_leads (id),
  actor_id uuid references auth.users (id) on delete set null,
  action text not null
    check (action in (
      'created',
      'updated',
      'status_changed',
      'soft_deleted',
      'restored'
    )),
  changed_fields text[] not null default '{}'::text[],
  old_status text check (
    old_status is null
    or old_status in (
      'new',
      'contacted',
      'scheduled',
      'confirmed',
      'cancelled',
      'completed',
      'closed'
    )
  ),
  new_status text check (
    new_status is null
    or new_status in (
      'new',
      'contacted',
      'scheduled',
      'confirmed',
      'cancelled',
      'completed',
      'closed'
    )
  ),
  created_at timestamptz not null default now()
);

create index appointment_leads_created_at_idx
  on public.appointment_leads (created_at desc);

create index appointment_leads_status_idx
  on public.appointment_leads (status);

create index appointment_leads_phone_idx
  on public.appointment_leads (phone);

create index appointment_leads_preferred_date_idx
  on public.appointment_leads (preferred_date);

create index appointment_lead_audit_lead_id_idx
  on public.appointment_lead_audit (lead_id, created_at desc);

create function public.is_esmi_admin()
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
      and ((select auth.jwt()) ->> 'aal') = 'aal2'
  );
$function$;

create function public.validate_esmi_admin()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  auth_email text;
begin
  select lower(auth_user.email)
    into auth_email
    from auth.users as auth_user
    where auth_user.id = new.user_id;

  if auth_email is distinct from 'esmi.excelcare@gmail.com'
     or lower(btrim(new.email)) <> 'esmi.excelcare@gmail.com' then
    raise exception 'Only the provisioned ESMI administrator can be registered';
  end if;

  new.email := auth_email;
  return new;
end;
$function$;

create function public.set_appointment_lead_metadata()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if new.consent_to_contact then
    new.consented_at := now();
  end if;

  return new;
end;
$function$;

create function public.update_appointment_lead_metadata()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());

  if old.deleted_at is null and new.deleted_at is not null then
    new.deleted_at := now();
    new.deleted_by := (select auth.uid());
  elsif old.deleted_at is not null and new.deleted_at is null then
    new.deleted_by := null;
  end if;

  return new;
end;
$function$;

create function public.audit_appointment_lead_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  changed_fields text[];
  audit_action text;
begin
  if tg_op = 'INSERT' then
    insert into public.appointment_lead_audit (
      lead_id,
      actor_id,
      action,
      changed_fields,
      new_status
    )
    values (
      new.id,
      (select auth.uid()),
      'created',
      array[
        'name',
        'email',
        'phone',
        'department',
        'preferred_doctor_name',
        'preferred_date',
        'preferred_time_window',
        'message',
        'lead_source',
        'consent_to_contact',
        'privacy_policy_version',
        'consented_at',
        'consent_text',
        'status',
        'staff_notes'
      ],
      new.status
    );

    return new;
  end if;

  changed_fields := array_remove(
    array[
      case when old.name is distinct from new.name then 'name' end,
      case when old.email is distinct from new.email then 'email' end,
      case when old.phone is distinct from new.phone then 'phone' end,
      case when old.department is distinct from new.department then 'department' end,
      case when old.preferred_doctor_name is distinct from new.preferred_doctor_name
        then 'preferred_doctor_name' end,
      case when old.preferred_date is distinct from new.preferred_date
        then 'preferred_date' end,
      case when old.preferred_time_window is distinct from new.preferred_time_window
        then 'preferred_time_window' end,
      case when old.message is distinct from new.message then 'message' end,
      case when old.lead_source is distinct from new.lead_source then 'lead_source' end,
      case when old.consent_to_contact is distinct from new.consent_to_contact
        then 'consent_to_contact' end,
      case when old.privacy_policy_version is distinct from new.privacy_policy_version
        then 'privacy_policy_version' end,
      case when old.consented_at is distinct from new.consented_at then 'consented_at' end,
      case when old.consent_text is distinct from new.consent_text then 'consent_text' end,
      case when old.status is distinct from new.status then 'status' end,
      case when old.staff_notes is distinct from new.staff_notes then 'staff_notes' end,
      case when old.deleted_at is distinct from new.deleted_at then 'deleted_at' end
    ]::text[],
    null::text
  );

  if cardinality(changed_fields) = 0 then
    return new;
  end if;

  if old.deleted_at is null and new.deleted_at is not null then
    audit_action := 'soft_deleted';
  elsif old.deleted_at is not null and new.deleted_at is null then
    audit_action := 'restored';
  elsif old.status is distinct from new.status then
    audit_action := 'status_changed';
  else
    audit_action := 'updated';
  end if;

  insert into public.appointment_lead_audit (
    lead_id,
    actor_id,
    action,
    changed_fields,
    old_status,
    new_status
  )
  values (
    new.id,
    (select auth.uid()),
    audit_action,
    changed_fields,
    old.status,
    new.status
  );

  return new;
end;
$function$;

revoke all privileges on function public.is_esmi_admin()
  from public, anon, authenticated;
revoke all privileges on function public.validate_esmi_admin()
  from public, anon, authenticated;
revoke all privileges on function public.set_appointment_lead_metadata()
  from public, anon, authenticated;
revoke all privileges on function public.update_appointment_lead_metadata()
  from public, anon, authenticated;
revoke all privileges on function public.audit_appointment_lead_change()
  from public, anon, authenticated;

grant execute on function public.is_esmi_admin() to authenticated;

create trigger esmi_admins_validate_identity
before insert or update on public.esmi_admins
for each row
execute function public.validate_esmi_admin();

create trigger appointment_leads_set_metadata
before insert on public.appointment_leads
for each row
execute function public.set_appointment_lead_metadata();

create trigger appointment_leads_update_metadata
before update on public.appointment_leads
for each row
execute function public.update_appointment_lead_metadata();

create trigger appointment_leads_audit_insert
after insert on public.appointment_leads
for each row
execute function public.audit_appointment_lead_change();

create trigger appointment_leads_audit_update
after update on public.appointment_leads
for each row
execute function public.audit_appointment_lead_change();

alter table public.esmi_admins enable row level security;
alter table public.esmi_admins force row level security;

alter table public.appointment_leads enable row level security;
alter table public.appointment_leads force row level security;

alter table public.appointment_lead_audit enable row level security;
alter table public.appointment_lead_audit force row level security;

revoke all privileges on table public.esmi_admins
  from public, anon, authenticated;
revoke all privileges on table public.appointment_leads
  from public, anon, authenticated;
revoke all privileges on table public.appointment_lead_audit
  from public, anon, authenticated;
revoke all privileges on sequence public.appointment_lead_audit_id_seq
  from public, anon, authenticated;

grant select on table public.appointment_leads to authenticated;
grant insert on table public.appointment_leads to service_role;
grant update (
  name,
  email,
  phone,
  department,
  preferred_doctor_name,
  preferred_date,
  preferred_time_window,
  message,
  lead_source,
  status,
  staff_notes,
  deleted_at
)
on table public.appointment_leads to authenticated;

grant select on table public.appointment_lead_audit to authenticated;

create policy "Only the ESMI administrator can read leads"
on public.appointment_leads
for select
to authenticated
using ((select public.is_esmi_admin()));

create policy "Only the ESMI administrator can update leads"
on public.appointment_leads
for update
to authenticated
using ((select public.is_esmi_admin()))
with check ((select public.is_esmi_admin()));

create policy "Only the ESMI administrator can read lead audit"
on public.appointment_lead_audit
for select
to authenticated
using ((select public.is_esmi_admin()));
