-- Run once in a new Supabase project.
create table public.admins (id uuid primary key references auth.users on delete cascade);
create table public.suspended (id uuid primary key references auth.users on delete cascade);
create table public.children (id uuid primary key default gen_random_uuid(), parent_id uuid not null references auth.users on delete cascade, nickname text not null check(char_length(nickname) between 1 and 30), created_at timestamptz not null default now());
create table public.progress (child_id uuid references public.children on delete cascade, lesson_id int check(lesson_id between 1 and 50), primary key(child_id,lesson_id));
alter table public.admins enable row level security;
alter table public.suspended enable row level security;
alter table public.children enable row level security;
alter table public.progress enable row level security;
revoke all on public.admins,public.suspended from anon,authenticated;
create function public.active_parent() returns boolean language sql stable security definer set search_path='' as $$ select auth.uid() is not null and not exists(select 1 from public.suspended where id=auth.uid()) $$;
create policy own_children on public.children for all to authenticated using(parent_id=auth.uid() and public.active_parent()) with check(parent_id=auth.uid() and public.active_parent());
create policy own_progress on public.progress for all to authenticated using(public.active_parent() and exists(select 1 from public.children c where c.id=child_id and c.parent_id=auth.uid())) with check(public.active_parent() and exists(select 1 from public.children c where c.id=child_id and c.parent_id=auth.uid()));
create function public.require_admin() returns void language plpgsql security definer set search_path='' as $$ begin if not exists(select 1 from public.admins where id=auth.uid()) or not public.active_parent() then raise exception 'Forbidden'; end if; end $$;
create function public.admin_summary() returns jsonb language plpgsql security definer set search_path='' as $$ begin perform public.require_admin(); return jsonb_build_object('parents',(select count(*) from auth.users),'children',(select count(*) from public.children),'completions',(select count(*) from public.progress)); end $$;
create function public.admin_accounts() returns table(id uuid,email text,suspended boolean) language plpgsql security definer set search_path='' as $$ begin perform public.require_admin(); return query select u.id,u.email::text,exists(select 1 from public.suspended s where s.id=u.id) from auth.users u where not exists(select 1 from public.admins a where a.id=u.id); end $$;
create function public.admin_suspend(target uuid,blocked boolean) returns void language plpgsql security definer set search_path='' as $$ begin perform public.require_admin(); if exists(select 1 from public.admins where id=target) then raise exception 'Cannot suspend admin'; end if; if blocked then insert into public.suspended values(target) on conflict do nothing; else delete from public.suspended where id=target; end if; end $$;
revoke execute on function public.admin_summary(),public.admin_accounts(),public.admin_suspend(uuid,boolean),public.require_admin(),public.active_parent() from public,anon;
grant execute on function public.admin_summary(),public.admin_accounts(),public.admin_suspend(uuid,boolean),public.active_parent() to authenticated;
grant select,insert,update,delete on public.children,public.progress to authenticated;
-- After registering your administrator account, run separately:
-- insert into public.admins(id) select id from auth.users where email='YOUR_EMAIL';
