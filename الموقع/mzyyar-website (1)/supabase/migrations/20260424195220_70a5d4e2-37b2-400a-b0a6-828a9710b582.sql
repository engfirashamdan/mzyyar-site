
-- 1. Extend job_applications with additional fields
ALTER TABLE public.job_applications
  ADD COLUMN IF NOT EXISTS country text,
  ADD COLUMN IF NOT EXISTS city text,
  ADD COLUMN IF NOT EXISTS current_position text,
  ADD COLUMN IF NOT EXISTS area_of_expertise text,
  ADD COLUMN IF NOT EXISTS preferred_location text,
  ADD COLUMN IF NOT EXISTS availability text,
  ADD COLUMN IF NOT EXISTS linkedin_url text,
  ADD COLUMN IF NOT EXISTS portfolio_url text;

-- 2. Replace the insert policy to allow the new optional fields with sensible length limits
DROP POLICY IF EXISTS "Anyone submit applications" ON public.job_applications;

CREATE POLICY "Anyone submit applications"
ON public.job_applications
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(full_name) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 320
  AND email LIKE '%_@_%.__%'
  AND length(phone) BETWEEN 3 AND 50
  AND length(job_title) BETWEEN 1 AND 300
  AND (cover_letter IS NULL OR length(cover_letter) <= 5000)
  AND (country IS NULL OR length(country) <= 100)
  AND (city IS NULL OR length(city) <= 100)
  AND (current_position IS NULL OR length(current_position) <= 200)
  AND (area_of_expertise IS NULL OR length(area_of_expertise) <= 200)
  AND (preferred_location IS NULL OR length(preferred_location) <= 200)
  AND (availability IS NULL OR length(availability) <= 200)
  AND (linkedin_url IS NULL OR length(linkedin_url) <= 500)
  AND (portfolio_url IS NULL OR length(portfolio_url) <= 500)
);

-- 3. Seed active 2026 openings
INSERT INTO public.jobs (title, slug, location, employment_type, short_description, description, active, created_at)
VALUES
  ('Digital Transformation Consultant', 'digital-transformation-consultant', 'Riyadh, Saudi Arabia', 'Full-time',
   'Support digital transformation initiatives and IT/OT integration across complex engineering and operational environments.',
   'Support digital transformation initiatives and IT/OT integration across complex engineering and operational environments.',
   true, '2026-07-10'),
  ('Network Engineer', 'network-engineer', 'Damascus, Syria', 'Full-time',
   'Provide advisory support in network design, infrastructure performance, and system reliability.',
   'Provide advisory support in network design, infrastructure performance, and system reliability.',
   true, '2026-07-01'),
  ('Risk Management Consultant', 'risk-management-consultant', 'Baghdad, Iraq', 'Full-time',
   'Support enterprise risk management programs, governance frameworks, and compliance advisory engagements.',
   'Support enterprise risk management programs, governance frameworks, and compliance advisory engagements.',
   true, '2026-06-18'),
  ('QA Engineer', 'qa-engineer', 'Riyadh, Saudi Arabia', 'Full-time',
   'Support quality assurance activities across engineering, technical, and regulated environments.',
   'Support quality assurance activities across engineering, technical, and regulated environments.',
   true, '2026-06-10'),
  ('Cloud Infrastructure Consultant', 'cloud-infrastructure-consultant', 'Damascus, Syria', 'Full-time',
   'Support cloud infrastructure strategy, assessment, optimization, and advisory initiatives.',
   'Support cloud infrastructure strategy, assessment, optimization, and advisory initiatives.',
   true, '2026-06-01'),
  ('HSE Consultant', 'hse-consultant', 'Basra, Iraq', 'Full-time',
   'Provide advisory support in health, safety, environmental compliance, and risk mitigation.',
   'Provide advisory support in health, safety, environmental compliance, and risk mitigation.',
   true, '2026-05-20'),
  ('Industrial Systems Engineer', 'industrial-systems-engineer', 'Riyadh, Saudi Arabia', 'Full-time',
   'Support industrial systems assessment, optimization, and engineering advisory activities.',
   'Support industrial systems assessment, optimization, and engineering advisory activities.',
   true, '2026-05-12'),
  ('Data Center Consultant', 'data-center-consultant', 'Baghdad, Iraq', 'Full-time',
   'Provide consulting and assessment services for data center infrastructure, capacity, and performance.',
   'Provide consulting and assessment services for data center infrastructure, capacity, and performance.',
   true, '2026-05-02'),
  ('Compliance Consultant', 'compliance-consultant', 'Damascus, Syria', 'Full-time',
   'Support regulatory compliance, governance frameworks, policy development, and audit readiness.',
   'Support regulatory compliance, governance frameworks, policy development, and audit readiness.',
   true, '2026-04-18'),
  ('Electrical Engineer', 'electrical-engineer', 'Riyadh, Saudi Arabia', 'Full-time',
   'Provide engineering advisory in electrical systems, infrastructure projects, and technical supervision.',
   'Provide engineering advisory in electrical systems, infrastructure projects, and technical supervision.',
   true, '2026-04-10'),
  ('Digital Transformation Engineer', 'digital-transformation-engineer', 'Baghdad, Iraq', 'Full-time',
   'Support digital systems integration, operational readiness, and transformation initiatives.',
   'Support digital systems integration, operational readiness, and transformation initiatives.',
   true, '2026-04-01'),
  ('Mechatronics Engineer', 'mechatronics-engineer', 'Aleppo, Syria', 'Full-time',
   'Support integration of mechanical, electrical, and control systems within industrial environments.',
   'Support integration of mechanical, electrical, and control systems within industrial environments.',
   true, '2026-03-18'),
  ('Environmental Consultant', 'environmental-consultant', 'Riyadh, Saudi Arabia', 'Full-time',
   'Provide advisory services in environmental compliance, sustainability systems, and regulatory alignment.',
   'Provide advisory services in environmental compliance, sustainability systems, and regulatory alignment.',
   true, '2026-03-10'),
  ('Validation Engineer – Pharma', 'validation-engineer-pharma', 'Damascus, Syria', 'Full-time',
   'Support validation, quality assurance, and compliance activities in pharmaceutical and regulated environments.',
   'Support validation, quality assurance, and compliance activities in pharmaceutical and regulated environments.',
   true, '2026-03-03'),
  ('GRC Specialist', 'grc-specialist', 'Baghdad, Iraq', 'Full-time',
   'Support governance, risk, and compliance frameworks across enterprise and regulated environments.',
   'Support governance, risk, and compliance frameworks across enterprise and regulated environments.',
   true, '2026-02-18'),
  ('Cybersecurity Consultant', 'cybersecurity-consultant', 'Riyadh, Saudi Arabia', 'Full-time',
   'Provide cybersecurity advisory, risk assessment, governance, and security framework support.',
   'Provide cybersecurity advisory, risk assessment, governance, and security framework support.',
   true, '2026-02-10'),
  ('IT Infrastructure Engineer', 'it-infrastructure-engineer', 'Damascus, Syria', 'Full-time',
   'Support IT infrastructure design, assessment, optimization, and technical advisory services.',
   'Support IT infrastructure design, assessment, optimization, and technical advisory services.',
   true, '2026-02-01'),
  ('Mechanical Engineer', 'mechanical-engineer', 'Basra, Iraq', 'Full-time',
   'Provide engineering advisory in mechanical systems, industrial facilities, and technical infrastructure.',
   'Provide engineering advisory in mechanical systems, industrial facilities, and technical infrastructure.',
   true, '2026-01-20'),
  ('Project Supervisor', 'project-supervisor', 'Riyadh, Saudi Arabia', 'Full-time',
   'Support supervision of project execution and ensure alignment with specifications, standards, and timelines.',
   'Support supervision of project execution and ensure alignment with specifications, standards, and timelines.',
   true, '2026-01-12'),
  ('Resident Engineer', 'resident-engineer', 'Baghdad, Iraq', 'Full-time',
   'Support on-site engineering supervision and ensure compliance with specifications, standards, and project requirements.',
   'Support on-site engineering supervision and ensure compliance with specifications, standards, and project requirements.',
   true, '2026-01-05')
ON CONFLICT (slug) DO NOTHING;
