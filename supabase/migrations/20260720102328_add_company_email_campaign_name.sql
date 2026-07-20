alter table campaign_brief.campaign_briefs
  add column if not exists company_name  text,
  add column if not exists email_address text,
  add column if not exists campaign_name text;
