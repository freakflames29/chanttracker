// import 'expo-sqlite/localStorage/install';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://hwmywybmmmhqjdriblno.supabase.co";

const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3bXl3eWJtbW1ocWpkcmlibG5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5OTI1MDgsImV4cCI6MjA3NzU2ODUwOH0.xJtNzXXhf_3ddthk5MgIRDe_9KTyKShdnnw0c4HjZ8Y";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  // auth: {
  //   storage: localStorage,
  //   autoRefreshToken: true,
  //   persistSession: true,
  //   detectSessionInUrl: false,
  // },
});
