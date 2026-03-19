-- Seed data for local development

-- Test user (password: "password123")
-- The actual user creation is handled by Supabase Auth
-- This seeds associated profile data

INSERT INTO public.user_profiles (id, email, full_name, avatar_url, created_at, updated_at)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'test@example.com', 'Test User', NULL, NOW(), NOW())
ON CONFLICT (id) DO NOTHING;
