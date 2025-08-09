export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">STEYG Agency</h3>
            <p className="text-gray-400">Show Them Everything You Got.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Liên kết</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="hover:underline" aria-label="Go to About page">Giới thiệu</a></li>
              <li><a href="/services" className="hover:underline" aria-label="Go to Services page">Dịch vụ</a></li>
              <li><a href="/projects" className="hover:underline" aria-label="Go to Projects page">Dự án</a></li>
              <li><a href="/contact" className="hover:underline" aria-label="Go to Contact page">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Theo dõi chúng tôi</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-700">
          &copy; {new Date().getFullYear()} STEYG Agency. All rights reserved.
        </div>
      </div>
    </footer>
  );
}