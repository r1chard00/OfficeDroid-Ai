-- Supabase grants EXECUTE on every new public-schema function to anon and
-- authenticated by default (so PostgREST can expose it as an RPC). That's
-- wrong for these three: create_business_with_owner should only be
-- callable by signed-in users, is_member_of is an internal RLS helper that
-- authenticated needs (policies invoke it) but anon never should, and
-- emit_invoice_status_event is a trigger function nobody should call
-- directly via /rest/v1/rpc/emit_invoice_status_event at all.

revoke execute on function create_business_with_owner(text, text) from anon;

revoke execute on function is_member_of(uuid) from public, anon;
grant execute on function is_member_of(uuid) to authenticated;

revoke execute on function emit_invoice_status_event() from public, anon, authenticated;
