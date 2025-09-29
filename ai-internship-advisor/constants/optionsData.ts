export const educationOptions: string[] = [
  '10th Pass',
  '12th Pass',
  'Diploma',
  'ITI',
  'Undergraduate (Pursuing)',
  'Graduate (B.A., B.Sc., B.Com, etc.)',
  'Postgraduate (M.A., M.Sc., etc.)',
  'Other',
];

export const popularSkillOptions: string[] = [
    'MS Office', 
    'Communication', 
    'Python', 
    'Java',
    'Digital Marketing',
    'Teamwork', 
];

export const allSkillOptions: string[] = [
    ...new Set([
        ...popularSkillOptions,
        'C',
        'C++',
        'JavaScript',
        'SQL',
        'React',
        'Node.js',
        'Git',
        'Cloud Computing (AWS/Azure)',
        'UI/UX Design',
        'SEO',
        'Machine Learning',
        'Cybersecurity',
        'Social Media',
        'Customer Service', 
        'Data Entry', 
        'Content Writing',
        'Graphic Design', 
        'Video Editing', 
        'Sales', 
        'Research',
        'English',
        'Basic Programming',
    ])
].sort();

export const popularInterestOptions: string[] = [
  'Technology', 
  'Artificial Intelligence',
  'E-commerce', 
  'Finance',
  'Healthcare',
];

export const allInterestOptions: string[] = [
    ...new Set([
        ...popularInterestOptions,
        'Government',
        'Agriculture', 
        'Education', 
        'Arts & Culture', 
        'Environment', 
        'Social Work', 
        'Marketing',
        'Cybersecurity',
        'Gaming',
        'Sustainable Development',
        'Automobile',
        'Aerospace',
        'Biotechnology',
        'Fashion',
        'Hospitality',
        'Legal Services',
        'Video Production',
    ])
].sort();