-- Preserve all existing users and projects.
CREATE TABLE IF NOT EXISTS public.project_volunteer (
    user_id INTEGER NOT NULL REFERENCES public.users(user_id) ON DELETE CASCADE,
    project_id INTEGER NOT NULL REFERENCES public.project(project_id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, project_id)
);
CREATE INDEX IF NOT EXISTS project_volunteer_project_idx ON public.project_volunteer(project_id);
