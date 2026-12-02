-- CSE 340 W02 Database Retrieval
-- Initial setup for a fresh course database. Existing tables are never dropped.

BEGIN;

CREATE TABLE public.organization (
    organization_id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    logo_filename VARCHAR(255) NOT NULL
);

CREATE TABLE public.category (
    category_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE public.project (
    project_id SERIAL PRIMARY KEY,
    organization_id INTEGER NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(180) NOT NULL,
    project_date DATE NOT NULL,
    CONSTRAINT fk_project_organization
        FOREIGN KEY (organization_id)
        REFERENCES public.organization (organization_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- Many-to-many relationship: projects can have multiple categories,
-- and each category can be used by multiple projects.
CREATE TABLE public.project_category (
    project_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,
    PRIMARY KEY (project_id, category_id),
    CONSTRAINT fk_project_category_project
        FOREIGN KEY (project_id)
        REFERENCES public.project (project_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_project_category_category
        FOREIGN KEY (category_id)
        REFERENCES public.category (category_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

INSERT INTO public.organization (name, description, contact_email, logo_filename) VALUES
('BrightFuture Builders', 'A nonprofit focused on improving community infrastructure through sustainable construction projects.', 'info@brightfuture.org', 'brightfuture-logo.png'),
('GreenHarvest Growers', 'An urban farming collective promoting food sustainability and education in local neighborhoods.', 'contact@greenharvest.org', 'greenharvest-logo.png'),
('UnityServe Volunteers', 'A volunteer coordination group supporting local charities and service initiatives.', 'hello@unityserve.org', 'unityserve-logo.png');

INSERT INTO public.category (name) VALUES
('Environmental'), ('Educational'), ('Community Service'), ('Health and Wellness');

INSERT INTO public.project (organization_id, title, description, location, project_date) VALUES
(2, 'Community Garden Day', 'Prepare garden beds, plant seedlings, and care for a shared green space.', 'Community Garden', '2026-12-05'),
(1, 'Reading Support', 'Read with young learners and support basic literacy practice.', 'Learning Center', '2026-12-06'),
(3, 'Neighborhood Clean-up', 'Collect litter and improve a shared public area with volunteers.', 'Central Neighborhood', '2026-12-07'),
(3, 'Wellness Check-in', 'Welcome visitors and share approved community wellness resources.', 'Community Hall', '2026-12-08'),
(2, 'Tree Planting', 'Plant native trees and learn how to care for young trees.', 'Riverside Park', '2026-12-09'),
(1, 'Homework Club', 'Help students organize assignments and practice learning skills.', 'BrightFuture Center', '2026-12-10'),
(3, 'Food Pantry Support', 'Sort donations and prepare food packages for local families.', 'UnityServe Pantry', '2026-12-11'),
(2, 'Park Restoration', 'Remove invasive plants and restore a neighborhood park area.', 'Oakview Park', '2026-12-12'),
(1, 'Digital Skills Workshop', 'Assist learners with basic computer and internet skills.', 'Learning Center', '2026-12-13'),
(3, 'Senior Community Visit', 'Spend time with older community members and help with approved activities.', 'Senior Center', '2026-12-14'),
(2, 'Recycling Awareness', 'Help residents learn recycling practices and sort recyclable materials.', 'Town Resource Hub', '2026-12-15'),
(1, 'Book Collection', 'Collect and organize gently used books for community readers.', 'BrightFuture Center', '2026-12-16'),
(3, 'Community Supplies Drive', 'Organize donated school and household supplies for distribution.', 'UnityServe Hall', '2026-12-17'),
(2, 'Garden Harvest', 'Harvest seasonal produce and prepare it for community distribution.', 'Community Garden', '2026-12-18'),
(1, 'Youth Mentoring Day', 'Encourage youth through goal setting, mentoring, and group activities.', 'BrightFuture Center', '2026-12-19');

-- Each project receives at least one category; some receive multiple.
INSERT INTO public.project_category (project_id, category_id) VALUES
(1, 1), (1, 3),
(2, 2), (2, 3),
(3, 1), (3, 3),
(4, 3), (4, 4),
(5, 1), (5, 3),
(6, 2),
(7, 3), (7, 4),
(8, 1), (8, 3),
(9, 2),
(10, 3), (10, 4),
(11, 1), (11, 3),
(12, 2), (12, 3),
(13, 3),
(14, 1), (14, 3),
(15, 2), (15, 3);

CREATE TABLE IF NOT EXISTS public.roles (role_id SERIAL PRIMARY KEY, role_name VARCHAR(30) UNIQUE NOT NULL);
INSERT INTO public.roles(role_name) VALUES ('user'),('admin') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS public.users (user_id SERIAL PRIMARY KEY, name VARCHAR(150) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, role_id INTEGER NOT NULL REFERENCES public.roles(role_id));

-- Preserve all existing users and projects.
CREATE TABLE IF NOT EXISTS public.project_volunteer (
    user_id INTEGER NOT NULL REFERENCES public.users(user_id) ON DELETE CASCADE,
    project_id INTEGER NOT NULL REFERENCES public.project(project_id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, project_id)
);
CREATE INDEX IF NOT EXISTS project_volunteer_project_idx ON public.project_volunteer(project_id);

COMMIT;

-- Verification queries:
-- SELECT * FROM organization ORDER BY organization_id;
-- SELECT * FROM project ORDER BY project_id;
-- SELECT * FROM category ORDER BY category_id;
-- SELECT project.title, organization.name
-- FROM project JOIN organization USING (organization_id);
