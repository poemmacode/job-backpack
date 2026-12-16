/*
  Sample rows for the landing page's drawn product UI (Feature 041). They show what Job Backpack
  holds, not real customers: company names are coined, no person is named, and no figure here is
  presented as a claim about the product.
*/

export type SampleStatus = 'interested' | 'applied' | 'interview' | 'offer' | 'rejected';

export const STATUS_LABEL: Record<SampleStatus, string> = {
  interested: 'Interested',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

export interface SampleApplication {
  role: string;
  company: string;
  place: string;
  status: SampleStatus;
  date: string;
}

export const SAMPLE_APPLICATIONS: SampleApplication[] = [
  {
    role: 'Senior Backend Engineer',
    company: 'Corvane',
    place: 'Remote',
    status: 'interview',
    date: '18 Nov',
  },
  {
    role: 'Data Engineer',
    company: 'Brasswick',
    place: 'Madrid',
    status: 'applied',
    date: '16 Nov',
  },
  {
    role: 'Platform Engineer',
    company: 'Ondura',
    place: 'Remote',
    status: 'offer',
    date: '14 Nov',
  },
  {
    role: 'Staff Frontend Engineer',
    company: 'Pellacore',
    place: 'Berlin',
    status: 'applied',
    date: '12 Nov',
  },
  {
    role: 'QA Automation Engineer',
    company: 'Mirefield',
    place: 'Remote',
    status: 'rejected',
    date: '10 Nov',
  },
  {
    role: 'Product Designer',
    company: 'Quillstone',
    place: 'Lisbon',
    status: 'interested',
    date: '9 Nov',
  },
  {
    role: 'DevOps Engineer',
    company: 'Tavrin',
    place: 'Remote',
    status: 'interview',
    date: '7 Nov',
  },
  { role: 'ML Engineer', company: 'Saltmere', place: 'London', status: 'applied', date: '5 Nov' },
  {
    role: 'Product Manager',
    company: 'Velloway',
    place: 'Remote',
    status: 'interested',
    date: '3 Nov',
  },
  {
    role: 'Data Scientist',
    company: 'Grenlow',
    place: 'Mexico City',
    status: 'applied',
    date: '1 Nov',
  },
  {
    role: 'Site Reliability Engineer',
    company: 'Harrowgate',
    place: 'Remote',
    status: 'rejected',
    date: '29 Oct',
  },
];

export const SAMPLE_HISTORY: { status: SampleStatus; date: string; note: string }[] = [
  { status: 'interested', date: '3 Nov', note: 'Saved from the careers page' },
  { status: 'applied', date: '5 Nov', note: 'Sent backend-v3.pdf' },
  { status: 'interview', date: '18 Nov', note: 'Technical round, 60 minutes' },
];

export const SAMPLE_RESUMES = [
  {
    name: 'backend-v3.pdf',
    tags: ['Go', 'Postgres'],
    sentTo: 'Corvane, Tavrin',
    icon: 'pdf' as const,
    isDefault: true,
  },
  {
    name: 'data-platform.pdf',
    tags: ['Spark', 'Airflow'],
    sentTo: 'Brasswick, Grenlow',
    icon: 'pdf' as const,
    isDefault: false,
  },
  {
    name: 'frontend-2026.docx',
    tags: ['React', 'TypeScript'],
    sentTo: 'Pellacore',
    icon: 'docx' as const,
    isDefault: false,
  },
  {
    name: 'ml-research.pdf',
    tags: ['PyTorch', 'MLOps'],
    sentTo: 'Saltmere',
    icon: 'pdf' as const,
    isDefault: false,
  },
];

export const SAMPLE_FUNNEL = [
  { status: 'applied' as const, count: 24 },
  { status: 'interview' as const, count: 7 },
  { status: 'offer' as const, count: 2 },
];
