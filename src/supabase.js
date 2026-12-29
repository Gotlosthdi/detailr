import { createClient } from '@supabase/supabase-js';
import { createDemoClient, isDemoAdmin } from './demoClient.js';
import { DEMO_STUDIO, DEMO_STUDIO_ADMIN, loadDemoStudio } from './demos/index.js';

export const SUPABASE_URL      = 'https://schuwlnuwaahmzauxayz.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_AjUFc3GPqcOUwgW8m466cw_vKdF6cUt';

const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// /admin?demo runs the admin on sample jobs held in the browser only.
// /<slug> and /<slug>/admin run a whole demo studio from src/demos.
export const DEMO_ADMIN = isDemoAdmin() || DEMO_STUDIO_ADMIN;
export const supabase = DEMO_STUDIO
  ? createDemoClient(client, { slug: DEMO_STUDIO, load: loadDemoStudio })
  : DEMO_ADMIN ? createDemoClient(client) : client;
