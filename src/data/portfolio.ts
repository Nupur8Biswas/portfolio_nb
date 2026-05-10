import { BarChart3, BrainCircuit, GraduationCap, MapPin } from 'lucide-react';

export const portfolio = {
  profile: {
    name: 'Nupur Biswas',
    location: 'Melbourne, Australia',
    email: 'nupur.biswas98@gmail.com',
    linkedin: '#',
    github: '#',
    facts: [
      { label: 'Location', value: 'Melbourne, Australia', icon: MapPin },
      { label: 'Education', value: 'Master of Data Science, RMIT University', icon: GraduationCap },
      { label: 'Focus', value: 'Data analytics, machine learning, web development', icon: BrainCircuit },
      { label: 'Approach', value: 'Insight-driven, human-centered, impact-focused', icon: BarChart3 },
    ],
  },
  education: [
    {
      degree: 'Master of Data Science',
      school: 'RMIT University, Melbourne',
      period: '2021 - 2023',
    },
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      school: 'GITAM University, India',
      period: '2016 - 2020',
    },
  ],
  experience: [
    {
      role: 'Freelance Data Analyst & Web Consultant',
      company: 'Self-employed, Melbourne',
      period: '2024 - Present',
      summary:
        'Analyzes website traffic with Google Analytics, Python, and SQL tracking, while guiding A/B tests, UX improvements, SEO, and new site modules.',
    },
    {
      role: 'Front-of-House Attendant',
      company: 'Station Hotel',
      period: '2024 - Present',
      summary:
        'Delivers customer service in a fast-paced hospitality setting and coordinates with teams to keep guest operations smooth.',
    },
    {
      role: 'Front-of-House Manager',
      company: 'Royal Standard Hotel, Melbourne',
      period: '2023 - 2024',
      summary:
        'Led front-of-house operations, improved service quality, and supported staff training for better customer experience.',
    },
    {
      role: 'Pro-Bono Data Analyst',
      company: 'Cultural Infusion, Melbourne',
      period: '2022 - 2023',
      summary:
        'Used ARIMA and grey models to analyze organizational gender disparities, and built Power BI dashboards for Diversity Atlas insights.',
    },
    {
      role: 'Web Developer',
      company: 'WordOKart, India',
      period: '2020 - 2021',
      summary:
        'Built Python token-key tooling and improved HTML, CSS, and JavaScript interfaces for better site functionality and online presence.',
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: [
        { name: 'Python', level: 5 },
        { name: 'SQL', level: 5 },
        { name: 'R', level: 4 },
        { name: 'JavaScript', level: 4 },
        { name: 'HTML/CSS', level: 4 },
      ],
    },
    {
      category: 'Data & Analytics',
      items: [
        { name: 'Pandas', level: 5 },
        { name: 'NumPy', level: 4 },
        { name: 'Power BI', level: 4 },
        { name: 'Tableau', level: 4 },
        { name: 'A/B Testing', level: 4 },
      ],
    },
    {
      category: 'ML & AI',
      items: [
        { name: 'Scikit-learn', level: 4 },
        { name: 'TensorFlow', level: 3 },
        { name: 'PyTorch', level: 3 },
        { name: 'NLP', level: 4 },
        { name: 'Predictive Analysis', level: 4 },
      ],
    },
    {
      category: 'Web & Cloud',
      items: [
        { name: 'React', level: 4 },
        { name: 'Node.js', level: 4 },
        { name: 'Flask', level: 3 },
        { name: 'AWS EC2/S3', level: 3 },
        { name: 'Docker', level: 2 },
      ],
    },
  ],
  projects: [
    {
      name: 'HealthGenius',
      summary:
        'Interactive healthcare chat application using React, Node.js, Azure OpenAI, ChatGPT, Azure Cognitive Services, and secure authentication.',
      tech: ['React', 'Node.js', 'Azure OpenAI', 'ChatGPT'],
      variant: 'health',
    },
    {
      name: 'LLM Answer Engine',
      summary:
        'Perplexity-inspired answer engine using React, Node.js, large language models, and NLP for accurate contextual responses.',
      tech: ['React', 'Node.js', 'LLMs', 'NLP'],
      variant: 'llm',
    },
  ],
  patent: {
    title: 'A Novel Method of Effective Sentiment Analysis System by Improved Relevance Vector Machine',
    summary: 'International patent for an efficient deep-learning based sentiment analysis system.',
  },
  certifications: [
    { name: 'Python for Everybody Specialization', issuer: 'University of Michigan, Coursera' },
    { name: 'Enterprise Design Thinking Practitioner', issuer: 'IBM' },
  ],
};
