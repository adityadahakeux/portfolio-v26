'use client';
import SmoothScroll from '@/components/SmoothScroll';
import { RoleProvider } from '@/components/RoleContext';
import Opening from '@/components/Opening';
import WorkIndex from '@/components/WorkIndex';
import Proof from '@/components/Proof';
import Journey from '@/components/desi/Journey';
import QuickFacts from '@/components/desi/QuickFacts';
import Faq from '@/components/desi/Faq';
import JsonLd from '@/components/JsonLd';
import { personLd, siteLd, faqLd } from '@/lib/seo';
import { Credentials, Method, Archive, Engagements, Closing } from '@/components/Sections';

// The homepage. Shared by `/` and every application link (`/for/<role>`).
// Order: conversation → credentials → the work (in the visitor's order) →
// proof (one screen rebuilt, then real screens) → journey (railway board) → method → archive →
// engagements → contact.
export default function HomePage({ initialRole = null, hero = 'desk' }) {
  return (
    <RoleProvider initialRole={initialRole}>
      <SmoothScroll>
        <main>
          <JsonLd data={[personLd, siteLd, faqLd]} />
          <Opening variant={hero} />
          <QuickFacts />
          <Credentials />
          <WorkIndex />
          <Proof />
          <Journey />
          <Method />
          <Archive />
          <Engagements />
          <Faq />
          <Closing />
        </main>
      </SmoothScroll>
    </RoleProvider>
  );
}
