-- ============================================
-- BSADS Supabase Database Schema
-- Run this in the Supabase SQL Editor
-- ============================================

-- Blog posts table
CREATE TABLE posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  featured_image TEXT,       -- URL from Supabase Storage
  excerpt TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON posts FOR SELECT USING (true);
CREATE POLICY "Public insert access" ON posts FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update access" ON posts FOR UPDATE USING (true);
CREATE POLICY "Public delete access" ON posts FOR DELETE USING (true);

-- Team members table
CREATE TABLE team (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  contributions TEXT[] NOT NULL,  -- array of strings
  image TEXT,                     -- URL from Supabase Storage
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE team ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON team FOR SELECT USING (true);
CREATE POLICY "Public insert access" ON team FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update access" ON team FOR UPDATE USING (true);
CREATE POLICY "Public delete access" ON team FOR DELETE USING (true);

-- About page content (single-row table)
CREATE TABLE about_content (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  problem_statement TEXT NOT NULL,
  project_solution TEXT NOT NULL,
  technologies TEXT[] NOT NULL,
  goals TEXT[] NOT NULL,
  description TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON about_content FOR SELECT USING (true);
CREATE POLICY "Public update access" ON about_content FOR UPDATE USING (true);
CREATE POLICY "Public insert access" ON about_content FOR INSERT WITH CHECK (true);

-- Gallery images table
CREATE TABLE gallery (
  id SERIAL PRIMARY KEY,
  src TEXT NOT NULL,              -- URL from Supabase Storage
  alt TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON gallery FOR SELECT USING (true);

-- ============================================
-- Sample data (matches local defaults)
-- ============================================

INSERT INTO posts (id, title, date, excerpt, content) VALUES
('system-design', 'System Design Phase', '2026-02-01',
 'Initial system architecture and requirements for BSADS.',
 'We began by outlining the system architecture for the Bee Swarming and Abscondment Detection System (BSADS). The design phase included:
- Identifying key components (IoT sensors, cloud backend, mobile app)
- Drafting data flow diagrams
- Selecting appropriate technologies for each module

This phase set the foundation for the rest of the project.'),

('data-visualization', 'Data Visualization Dashboard', '2026-02-15',
 'Building interactive dashboards to visualize hive sensor data in real time.',
 'We developed a data visualization dashboard to display real-time and historical hive data:
- Temperature and humidity trends over time
- Sound level frequency analysis
- Anomaly detection highlights
- Interactive charts for comparing hive conditions

The dashboard enables beekeepers and researchers to quickly interpret sensor data and identify potential swarming or abscondment events.'),

('ml-training', 'Machine Learning Model Training', '2026-03-01',
 'Training and evaluating models for swarming detection.',
 'Collected sensor data was used to train machine learning models to detect swarming and abscondment events. We experimented with:
- Random Forest and SVM classifiers
- Feature engineering from sensor data
- Model evaluation and tuning

Initial results are promising, with high accuracy on test data.');

INSERT INTO team (name, role, contributions) VALUES
('Nankya Shadia', 'Machine Learning Lead', ARRAY['Developed ML models for event detection', 'Data preprocessing and feature engineering', 'Model evaluation and tuning']),
('Ahaabwe Derrick', 'IoT Integration Specialist', ARRAY['Integrated sensors with microcontroller', 'Developed data collection firmware', 'Hardware troubleshooting']),
('Abinsinguza Lasse', 'Mobile App Developer', ARRAY['Built mobile monitoring app', 'Implemented real-time notifications', 'UI/UX design for app']),
('Efrata Aron', 'Cloud Backend Engineer', ARRAY['Set up cloud data pipeline', 'API development', 'Database management']);

INSERT INTO about_content (id, problem_statement, project_solution, technologies, goals, description) VALUES
(1,
 'Bee colonies are at risk due to swarming and abscondment, leading to significant losses for beekeepers and negative impacts on agriculture and biodiversity. Early detection and intervention are crucial for sustainable beekeeping.',
 'The Bee Swarming and Abscondment Detection System (BSADS) leverages IoT sensors, machine learning, and cloud data processing to monitor hive conditions and alert beekeepers to potential swarming or abscondment events in real time.',
 ARRAY['IoT sensors for hive monitoring', 'Machine learning for event detection', 'Cloud data processing and analytics', 'Mobile application for real-time alerts'],
 ARRAY['Reduce bee colony loss', 'Enable data-driven beekeeping', 'Support agricultural research', 'Promote environmental sustainability'],
 'The system collects data from hive sensors, processes it in the cloud, and uses machine learning models to detect abnormal patterns. Alerts are sent to beekeepers via a mobile app, enabling timely intervention.'
);

-- ============================================
-- Storage bucket (create via Supabase Dashboard)
-- ============================================
-- 1. Go to Storage in your Supabase dashboard
-- 2. Create a new public bucket called "images"
-- 3. Upload your images there
-- 4. Use the public URL as featured_image/image/src values
