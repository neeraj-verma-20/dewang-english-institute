create type public.app_role as enum ('admin', 'student');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
create index on public.user_roles(user_id);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "own or admin read profiles" on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "update own profile" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
create policy "own or admin read roles" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), coalesce(new.email, ''));
  insert into public.user_roles (user_id, role) values (new.id, 'student');
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.profiles_guard()
returns trigger language plpgsql set search_path = public as $$
begin
  new.id := old.id; new.email := old.email; new.created_at := old.created_at; new.updated_at := now();
  return new;
end; $$;
create trigger profiles_guard before update on public.profiles for each row execute function public.profiles_guard();

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  level text not null default 'Beginner to Intermediate',
  thumbnail_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.courses to anon;
grant select, insert, update, delete on public.courses to authenticated;
grant all on public.courses to service_role;
alter table public.courses enable row level security;
create policy "read published courses" on public.courses for select to anon, authenticated
  using (is_published or public.has_role(auth.uid(), 'admin'));
create policy "admin manage courses" on public.courses for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text not null default '',
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index on public.modules(course_id, position);
grant select on public.modules to anon;
grant select, insert, update, delete on public.modules to authenticated;
grant all on public.modules to service_role;
alter table public.modules enable row level security;
create policy "read modules of published course" on public.modules for select to anon, authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.is_published) or public.has_role(auth.uid(), 'admin'));
create policy "admin manage modules" on public.modules for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text not null default '',
  position int not null default 0,
  video_path text,
  is_free_preview boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.lessons(module_id, position);
create index on public.lessons(course_id);
grant select on public.lessons to anon;
grant select, insert, update, delete on public.lessons to authenticated;
grant all on public.lessons to service_role;
alter table public.lessons enable row level security;
create policy "read published lessons" on public.lessons for select to anon, authenticated
  using (is_published or public.has_role(auth.uid(), 'admin'));
create policy "admin manage lessons" on public.lessons for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'active',
  granted_by uuid,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);
create index on public.enrollments(course_id);
grant select, insert, update, delete on public.enrollments to authenticated;
grant all on public.enrollments to service_role;
alter table public.enrollments enable row level security;
create policy "own or admin read enrollments" on public.enrollments for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "admin manage enrollments" on public.enrollments for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create or replace function public.is_enrolled(_user_id uuid, _course_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.enrollments where user_id = _user_id and course_id = _course_id and status = 'active')
$$;

create or replace function public.can_access_lesson(_user_id uuid, _lesson_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.lessons l
    where l.id = _lesson_id and (
      public.has_role(_user_id, 'admin')
      or (l.is_published and (l.is_free_preview or public.is_enrolled(_user_id, l.course_id)))
    )
  )
$$;

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  last_position_seconds numeric not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);
create index on public.lesson_progress(lesson_id);
grant select, insert, update on public.lesson_progress to authenticated;
grant all on public.lesson_progress to service_role;
alter table public.lesson_progress enable row level security;
create policy "own or admin read progress" on public.lesson_progress for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "insert own progress" on public.lesson_progress for insert to authenticated
  with check (user_id = auth.uid() and public.can_access_lesson(auth.uid(), lesson_id));
create policy "update own progress" on public.lesson_progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid() and public.can_access_lesson(auth.uid(), lesson_id));

create table public.course_materials (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  title text not null,
  file_path text not null,
  created_at timestamptz not null default now()
);
create index on public.course_materials(lesson_id);
grant select on public.course_materials to anon;
grant select, insert, update, delete on public.course_materials to authenticated;
grant all on public.course_materials to service_role;
alter table public.course_materials enable row level security;
create policy "read materials of published lessons" on public.course_materials for select to anon, authenticated
  using (exists (select 1 from public.lessons l where l.id = lesson_id and l.is_published) or public.has_role(auth.uid(), 'admin'));
create policy "admin manage materials" on public.course_materials for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "admin read course storage" on storage.objects for select to authenticated
  using (bucket_id in ('thumbnails','course-videos','course-materials') and public.has_role(auth.uid(), 'admin'));
create policy "admin write course storage" on storage.objects for insert to authenticated
  with check (bucket_id in ('thumbnails','course-videos','course-materials') and public.has_role(auth.uid(), 'admin'));
create policy "admin update course storage" on storage.objects for update to authenticated
  using (bucket_id in ('thumbnails','course-videos','course-materials') and public.has_role(auth.uid(), 'admin'));
create policy "admin delete course storage" on storage.objects for delete to authenticated
  using (bucket_id in ('thumbnails','course-videos','course-materials') and public.has_role(auth.uid(), 'admin'));

insert into public.courses (title, description, level) values (
  'Spoken English Mastery',
  'A structured program to build fluency, correct grammar and real-world speaking confidence — from everyday conversations to interviews and presentations.',
  'Beginner to Intermediate'
);