import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <svg
              className="w-8 h-8 text-indigo-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="text-xl font-bold text-gray-900">WriteFlow</span>
          </div>
          
          <nav className="hidden md:flex space-x-10">
            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">기능</Link>
            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">요금제</Link>
            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">FAQ</Link>
            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">문의하기</Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">로그인</Link>
            <Link
              href="#"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm"
            >
              무료 체험 시작
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
