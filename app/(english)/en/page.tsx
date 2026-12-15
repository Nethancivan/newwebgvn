import { LandingPage } from '@/components/landing-page';

export const revalidate = 86400;

export default function EnglishPage() {
  return <LandingPage locale="en" />;
}
