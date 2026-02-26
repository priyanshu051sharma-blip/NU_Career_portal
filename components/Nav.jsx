import Link from 'next/link'

export default function Nav() {
  return (
    <header className='card-gradient shadow-lg sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
        <Link href="/" className='flex items-center gap-2 group'>
          <div className='text-2xl'>🚀</div>
          <div className='font-bold text-lg gradient-text group-hover:opacity-80 transition-opacity'>
            NUCareer
          </div>
        </Link>
        
        <nav className='hidden md:flex gap-8'>
          {[
            { href: '/', label: 'Home' },
            { href: '/dashboard', label: 'Dashboard' },
            { href: '/profile', label: 'Profile' },
            { href: '/community', label: 'Community' },
            { href: '/interview', label: 'Interview' },
          ].map((item, idx) => (
            <Link 
              key={idx}
              href={item.href}
              className='text-slate-700 font-medium hover:text-red-600 transition-colors duration-300 relative group'
            >
              {item.label}
              <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-[#ef4444] group-hover:w-full transition-all duration-300'></span>
            </Link>
          ))}
        </nav>

        <Link 
          href="/login"
          className='btn-primary px-6 py-2 rounded-lg font-semibold text-sm'
        >
          Login
        </Link>
      </div>
    </header>
  )
}