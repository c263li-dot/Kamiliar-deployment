import Link from 'next/link';
import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import {
  CarFrontIcon,
  DumbbellIcon,
  LaptopIcon,
  MartiniIcon,
  ShapesIcon,
  TreesIcon,
} from 'lucide-react';

export default function Amenities2() {
  return (
    <section className='py-16 lg:py-32 px-12 bg-[#fcf9f7] text-[#42a394] text-left overflow-x-hidden'>
      <div className='max-w-[1360px] container mx-auto text-[#42a394] uppercase'>
        <FadeInOnScroll direction='zoom'>
          <h3 className='text-[20px] lg:text-[20px] tracking-[5px] font-medium mb-16 uppercase lg:leading-[24px] text-center'>
            Elevated Everyday Living
          </h3>
        </FadeInOnScroll>
        <FadeInOnScroll direction='up'>
          <div className='grid grid-cols-3 gap-8 lg:gap-16'>
            <div className='col-span-3 lg:col-span-1 flex flex-col items-center justify-center'>
              <TreesIcon className='text-[#42a394] h-[40px] w-[40px]' />
              <div className='text-xs font-bold pt-[6px]'>
                Private Courtyard
              </div>
            </div>
            <div className='col-span-3 lg:col-span-1 flex flex-col items-center justify-center'>
              <ShapesIcon className='text-[#42a394] h-[40px] w-[40px]' />
              <div className='text-xs font-bold pt-[6px]'>
                Children’s Play Area
              </div>
            </div>
            <div className='col-span-3 lg:col-span-1 flex flex-col items-center justify-center'>
              <DumbbellIcon className='text-[#42a394] h-[40px] w-[40px]' />
              <div className='text-xs font-bold pt-[6px]'>Fitness Centre</div>
            </div>
            <div className='col-span-3 lg:col-span-1 flex flex-col items-center justify-center'>
              <MartiniIcon className='text-[#42a394] h-[40px] w-[40px]' />
              <div className='text-xs font-bold pt-[6px]'>
                Lounge with Full Kitchen
              </div>
            </div>
            <div className='col-span-3 lg:col-span-1 flex flex-col items-center justify-center'>
              <LaptopIcon className='text-[#42a394] h-[40px] w-[40px]' />
              <div className='text-xs font-bold pt-[6px]'>Office Hub</div>
            </div>
            <div className='col-span-3 lg:col-span-1 flex flex-col items-center justify-center'>
              <CarFrontIcon className='text-[#42a394] h-[40px] w-[40px]' />
              <div className='text-xs font-bold pt-[6px]'>
                Parking Space Included
              </div>
            </div>
          </div>
        </FadeInOnScroll>
        <div className='text-center pt-16'>
          <Link
            href='/amenities'
            className='inline-block hover:text-white px-6 py-3 transition-colors uppercase hover:bg-[#42a394] border border-[#42a394] text-[10px] tracking-[2px] font-semibold'
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
