-- Only replace the seeded test data. Preserve independently edited profiles.
update public.settings_sections
set details = '[
    {"label": "Email", "value": "nischal.design@gmail.com"},
    {"label": "GitHub", "value": "github.com/nerdynischal", "href": "https://github.com/nerdynischal"}
  ]'::jsonb
where id = 'contact'
  and details = '[
    {"label": "Email", "value": "test@example.test"},
    {"label": "LinkedIn", "value": "linkedin.com", "href": "https://www.linkedin.com/"},
    {"label": "GitHub", "value": "github.com", "href": "https://github.com/"}
  ]'::jsonb;
