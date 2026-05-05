import md0 from './content/introduction.md?raw';
import md1 from './content/runbook.md?raw';
import md2 from './content/workflow.md?raw';
import md3 from './content/feature-doc.md?raw';
import md4 from './content/how-to.md?raw';
import md5 from './content/faq.md?raw';
import md6 from './content/onboarding.md?raw';

export const sections = [
  { id: 'introduction', label: 'Introduction', title: 'Introduction', markdown: md0 },
  { id: 'runbook', label: 'Runbook', title: 'Runbook', markdown: md1 },
  { id: 'workflow', label: 'Workflow', title: 'Workflow', markdown: md2 },
  { id: 'feature-doc', label: 'Feature Doc', title: 'Feature Doc', markdown: md3 },
  { id: 'how-to', label: 'How-To', title: 'How-To', markdown: md4 },
  { id: 'faq', label: 'FAQ', title: 'FAQ', markdown: md5 },
  { id: 'onboarding', label: 'Onboarding', title: 'Onboarding', markdown: md6 }
];
