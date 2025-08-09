import Link from 'next/link';
import Navigation from './Navigation';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">
          <Link href="/">STEYG</Link>
        </div>
        <Navigation />
      </div>
    </header>
  );
}