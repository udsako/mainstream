-- Run this in Supabase SQL Editor to add support for bundled multi-event postings.
alter table opportunities add column if not exists sub_events jsonb;
