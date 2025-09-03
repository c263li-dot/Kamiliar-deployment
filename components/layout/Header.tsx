import Link from 'next/link';
import Logo from './Logo';
import MobileMenu from './MobileMenu';

export default function Header() {
  return (
    <header className='flex items-center justify-between py-4 px-4 xl:px-8 leading-[10px] uppercase font-semibold tracking-[3.2px] text-white text-sm transition-all duration-500'>
      <div className='flex items-center'>
        <Link href='/'>
          <Logo />
        </Link>
      </div>
      <nav aria-label='Main navigation'>
        <ul className='hidden xl:flex space-x-6 items-center'>
          <li>
            <Link href='/residences' className='hover:opacity-75'>
              Residences
            </Link>
          </li>
          <li>
            <Link href='/amenities' className='hover:opacity-75'>
              Amenities
            </Link>
          </li>
          <li>
            <Link href='/neighbourhood' className='hover:opacity-75'>
              Neighbourhood
            </Link>
          </li>
          <li>
            <Link href='/floorplans' className='hover:opacity-75'>
              Floorplans
            </Link>
          </li>
          <li>
            <Link href='/developer' className='hover:opacity-75'>
              Developer
            </Link>
          </li>
          <li>
            <Link href='/register' className='border border-white p-1 block'>
              <p className='border border-white/60 hover:border-white p-3 px-5 text-[10px] tracking-widest font-bold transition-all duration-300'>
                Register
              </p>
            </Link>
          </li>
        </ul>
        <MobileMenu />
      </nav>
    </header>
  );
}
