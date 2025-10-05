-- First, enable RLS for all tables
alter table profiles enable row level security;
alter table salons enable row level security;
alter table salon_members enable row level security;
alter table customers enable row level security;
alter table services enable row level security;
alter table appointments enable row level security;
alter table invoices enable row level security;
alter table messages enable row level security;

-- Helper function to get a user's role in a specific salon
create or replace function get_user_role(p_user_id uuid, p_salon_id uuid)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text;
begin
  select role into v_role
  from salon_members
  where user_id = p_user_id and salon_id = p_salon_id;
  return v_role;
end;
$$;

-- Helper function to check if a user is a member of a specific salon
create or replace function is_salon_member(p_user_id uuid, p_salon_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  return exists (
    select 1
    from salon_members
    where user_id = p_user_id and salon_id = p_salon_id
  );
end;
$$;

--
-- Policies for `profiles`
--
create policy "Users can view their own profile" on profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Salon members can view profiles of other members in the same salon" on profiles
  for select using (
    exists (
      select 1 from salon_members sm1
      join salon_members sm2 on sm1.salon_id = sm2.salon_id
      where sm1.user_id = auth.uid() and sm2.user_id = profiles.id
    )
  );

--
-- Policies for `salons`
--
create policy "Salon members can view their own salon" on salons
  for select using (is_salon_member(auth.uid(), id));

create policy "Owners can create salons" on salons
  for insert with check (auth.uid() = owner_id);

create policy "Owners and managers can update their salon" on salons
  for update using (get_user_role(auth.uid(), id) in ('owner', 'manager'));

--
-- Policies for `salon_members`
--
create policy "Users can view their own membership" on salon_members
  for select using (user_id = auth.uid());

create policy "Owners and managers can view all members of their salon" on salon_members
  for select using (get_user_role(auth.uid(), salon_id) in ('owner', 'manager'));

create policy "Owners and managers can add new members" on salon_members
  for insert with check (get_user_role(auth.uid(), salon_id) in ('owner', 'manager'));

create policy "Owners and managers can remove members" on salon_members
  for delete using (get_user_role(auth.uid(), salon_id) in ('owner', 'manager'));

create policy "Members cannot update their own roles" on salon_members
  for update using (false);

--
-- Policies for `customers`
--
create policy "Salon staff can manage customers in their salon" on customers
  for all using (is_salon_member(auth.uid(), salon_id));

create policy "Customers can see their own profile" on customers
  for select using (user_id = auth.uid());

--
-- Policies for `services`
--
create policy "Anyone can view services" on services
  for select using (true);

create policy "Owners and managers can manage services in their salon" on services
  for all using (get_user_role(auth.uid(), salon_id) in ('owner', 'manager'));

--
-- Policies for `appointments`
--
create policy "Salon staff can view all appointments in their salon" on appointments
  for select using (is_salon_member(auth.uid(), salon_id));

create policy "Customers can view their own appointments" on appointments
  for select using (exists (select 1 from customers where id = appointments.customer_id and user_id = auth.uid()));

create policy "Salon staff can manage appointments in their salon" on appointments
  for insert, update, delete using (is_salon_member(auth.uid(), salon_id));

create policy "Customers can create their own appointments" on appointments
  for insert with check (exists (select 1 from customers where id = appointments.customer_id and user_id = auth.uid()));

--
-- Policies for `invoices`
--
create policy "Salon staff can view all invoices in their salon" on invoices
  for select using (is_salon_member(auth.uid(), salon_id));

create policy "Customers can view their own invoices" on invoices
  for select using (exists (select 1 from customers where id = invoices.customer_id and user_id = auth.uid()));

create policy "Owners and managers can manage invoices in their salon" on invoices
  for all using (get_user_role(auth.uid(), salon_id) in ('owner', 'manager'));

--
-- Policies for `messages`
--
create policy "Users can view their own messages" on messages
  for select using (auth.uid() = sender_id or auth.uid() = recipient_id);

create policy "Users can send messages" on messages
  for insert with check (auth.uid() = sender_id);