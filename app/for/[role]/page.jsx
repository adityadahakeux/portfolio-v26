import { notFound } from 'next/navigation';
import HomePage from '@/components/HomePage';
import { ROLES, roleById } from '@/lib/roles';

// APPLICATION LINKS — adityadahake.com/for/<role>
// Send this link with a job application. The site opens already set up for
// that role, and each link shows up as its own page in Vercel Analytics, so
// you can see which applications were opened.
export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map((r) => ({ role: r.id }));
}

export function generateMetadata({ params }) {
  const role = roleById(params.role);
  if (!role) return {};
  return {
    title: `Aditya Dahake — Senior Product Designer · ${role.chip}`,
    description: role.briefing[0],
    alternates: { canonical: '/' },
  };
}

export default function ForRole({ params }) {
  if (!roleById(params.role)) notFound();
  return <HomePage initialRole={params.role} />;
}
