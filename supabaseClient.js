import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rjcvhguopioahxapduen.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqY3ZoZ3VvcGlvYWh4YXBkdWVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3MTYzMzksImV4cCI6MjA4ODI5MjMzOX0.De30bwZiuliWPk2ownfQyujUDxhCog2ZyGreaaMfGMM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)