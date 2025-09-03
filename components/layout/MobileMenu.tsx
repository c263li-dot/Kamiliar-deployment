'use client';
import { MenuIcon, X } from 'lucide-react';
import { useState } from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import Image from 'next/image';
import Link from 'next/link';

export default function MobileMenu() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div>
      <Drawer
        direction='top'
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
      >
        <DrawerTrigger asChild>
          <button
            type='button'
            className='-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700'
          >
            <span className='sr-only'>Open menu</span>
            <MenuIcon
              aria-hidden='true'
              className='size-8 stroke-1 text-white xl:hidden'
            />
          </button>
        </DrawerTrigger>
        <DrawerContent className='bg-[#93624f] h-[600px] overflow-scroll border-none'>
          <DrawerClose className='absolute top-6 -right-2 h-12 w-12 text-white'>
            <X aria-hidden='true' className='size-8 stroke-1 text-white' />
          </DrawerClose>
          <DrawerHeader>
            <DrawerTitle className='h-20 flex items-center justify-start'>
              <Image
                src='/images/Kamilia-horizontal-1-3.png'
                alt='Kamilia Langley Logo'
                width={264}
                height={50}
                className='object-contain  transition-all duration-500 w-[237.52px] h-[45px]'
              />
            </DrawerTitle>
          </DrawerHeader>
          <ul className='space-y-8 px-4 text-white uppercase text-2xl font-semibold tracking-[3.5px]'>
            <li onClick={() => setMobileMenuOpen(false)}>
              <Link href='/residences' className='hover:opacity-75'>
                Residences
              </Link>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <Link href='/amenities' className='hover:opacity-75'>
                Amenities
              </Link>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <Link href='/neighbourhood' className='hover:opacity-75'>
                Neighbourhood
              </Link>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <Link href='/floorplans' className='hover:opacity-75'>
                Floorplans
              </Link>
            </li>
            <li onClick={() => setMobileMenuOpen(false)}>
              <Link href='/developer' className='hover:opacity-75'>
                Developer
              </Link>
            </li>
            <li className='pt-6' onClick={() => setMobileMenuOpen(false)}>
              <Link
                href='/register'
                className='border border-white p-1 block w-fit'
              >
                <p className='border border-white/60 hover:border-white py-7 px-10 text-2xl tracking-widest font-bold w-fit transition-all duration-300'>
                  Register
                </p>
              </Link>
            </li>
          </ul>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
