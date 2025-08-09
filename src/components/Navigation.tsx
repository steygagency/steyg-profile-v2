import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/services', label: 'Dịch vụ' },
  { href: '/projects', label: 'Dự án' },
  { href: '/lookbook', label: 'Lookbook' },
  { href: '/contact', label: 'Liên hệ' },
];

export default function Navigation() {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex space-x-8">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-gray-600 hover:text-gray-900 transition-colors" aria-label={`Go to ${link.label} page`}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}