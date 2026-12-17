// DireGebeya public Supabase client configuration. Keep only publishable client credentials here.
const SUPABASE_URL='https://rcbwsmghwodmhdyskgwf.supabase.co';
const SUPABASE_ANON_KEY='sb_publishable_oZRV0I1pfgxRjUvHPk0mIQ_EbPCqqVA';
const db=window.supabase?.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
