-- Bootstrapping a brand-new tenant requires inserting a business row and
-- an owner membership row together, before any membership exists to
-- satisfy the normal RLS policies. This security-definer RPC does both
-- atomically and is the only supported way to create a business.
create or replace function create_business_with_owner(business_name text, business_sector text default 'general')
returns businesses
language plpgsql
security definer
set search_path = public
as $$
declare
  new_business businesses;
begin
  insert into businesses (name, sector) values (business_name, business_sector)
  returning * into new_business;

  insert into memberships (business_id, user_id, role)
  values (new_business.id, auth.uid(), 'owner');

  return new_business;
end;
$$;

revoke all on function create_business_with_owner(text, text) from public;
grant execute on function create_business_with_owner(text, text) to authenticated;
