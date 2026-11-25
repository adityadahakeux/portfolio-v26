import HomePage from '@/components/HomePage';

// Alternative first screen: a design canvas instead of the system map.
export const metadata = { title: 'Aditya Dahake — Product Designer (hero B)', robots: { index: false } };
export default function HeroB() {
  return <HomePage hero="canvas" />;
}
