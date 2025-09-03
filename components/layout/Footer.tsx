import Link from 'next/link';
import Image from 'next/image';
import { Separator } from '../ui/separator';
import FadeInOnScroll from '../custom-ui/face-in-on-scroll';

export default function Footer() {
  return (
    <footer className='bg-[#93624f] text-white py-12 px-4'>
      <div className='max-w-max-w-[1360px] container mx-auto'>
        <nav>
          <ul className='hidden md:flex items-center justify-center gap-8 uppercase font-medium text-sm'>
            <li>
              <Link href='/residences' className='hover:underline'>
                Residences
              </Link>
            </li>
            <li>
              <Link href='/amenities' className='hover:underline'>
                Amenities
              </Link>
            </li>
            <li>
              <Link href='/neighbourhood' className='hover:underline'>
                Neighbourhood
              </Link>
            </li>
            <li>
              <Link href='/floorplans' className='hover:underline'>
                Floorplans
              </Link>
            </li>
            <li>
              <Link href='/developer' className='hover:underline'>
                Developer
              </Link>
            </li>
            <li>
              <Link href='/register' className='hover:underline'>
                Register
              </Link>
            </li>
          </ul>
        </nav>

        <FadeInOnScroll direction='up'>
          <div className='flex flex-col items-center justify-center gap-4 mt-14'>
            <p className='mb-2'>
              <Link
                href='mailto:info@kamilialangley.ca'
                className='hover:underline-offset-4 text-[24px] font-medium underline hover:text-white/50 transition-all duration-300 text-white'
              >
                info@kamilialangley.ca
              </Link>
            </p>
            <h3 className='text-xl mb-2 uppercase tracking-normal md:tracking-[5px] font-medium pt-8 pb-2 whitespace-nowrap'>
              Sales Centre – by appointment
            </h3>
            <p className=''>
              <Link
                href='https://www.google.com/maps/place/20500+56+Ave,+Langley,+BC+V3A+4G3/data=!4m2!3m1!1s0x5485cfd2b0540465:0x3d3be06a42c0ba7f?sa=X&ved=1t:242&ictx=111'
                target='_blank'
                rel='noopener noreferrer'
                className='hover:underline uppercase text-[24px] font-medium hover:text-white/50 transition-all duration-300 flex flex-col items-center justify-center'
              >
                <span>20500 56 Avenue, Langley, BC</span>
                <span className='-mt-2'>V3A 4G3</span>
              </Link>
            </p>
          </div>
        </FadeInOnScroll>

        <Separator className='my-14 bg-white/25 mx-auto max-w-7xl' />

        <div className='flex flex-col lg:flex-row items-center justify-evenly gap-4 mt-8'>
          <div className='relative h-[180px] w-[180px]'>
            <Link
              href='https://kingdomproperty.ca'
              target='_blank'
              rel='noreferrer'
            >
              <Image
                src='/images/logo-kingdom-1.png'
                alt='Kingdom Logo'
                fill
                priority
                className='object-contain '
              />{' '}
            </Link>
          </div>
          <Link href='/'>
            <div className='relative h-[120px] w-[120px] md:h-[180px] md:w-[180px]'>
              <Image
                src='/images/Group-5.png'
                alt='Kamilia Langley Logo'
                fill
                priority
                className='object-contain '
              />
            </div>
          </Link>
          <div className='relative h-[180px] w-[180px]'>
            <Link
              href='https://everprosper.com'
              target='_blank'
              rel='noreferrer'
            >
              <Image
                src='/images/file-2-1.png'
                alt='Everprosper Logo'
                fill
                priority
                className='object-contain '
              />
            </Link>
          </div>
        </div>

        <div className='max-w-7xl mx-auto mt-16 pt-8 text-sm text-white text-center'>
          <p className='mb-2 font-medium'>
            Copyright &copy; 2025 Kamilia Langley
          </p>
          <p className='text-xs mt-4 font-medium'>
            <em>
              This is not an offering for sale, such an offering may only be
              accompanied by a Disclosure Statement. E.&O.E. Renderings
              displayed are artist’s renditions only, the developer reserves the
              right to change designs or specifications without notice. The
              Developer reserves the right to make modifications to plans,
              project materials and specifications to maintain the high
              standards of this development.
            </em>
          </p>
        </div>
      </div>
    </footer>
  );
}
