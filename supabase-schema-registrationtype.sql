-- Run this in Supabase SQL Editor to track participant vs spectator registrations.
alter table applications add column if not exists registration_type text;
