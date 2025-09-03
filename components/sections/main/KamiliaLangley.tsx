import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import AnimatedText from '@/components/custom-ui/animated-text';

export default function KamiliaLangley() {
  return (
    <section className='relative w-full overflow-x-hidden'>
      <div className='absolute top-0 left-0 w-full h-2/3 bg-white -z-1' />

      <div className='lg:grid grid-cols-5 gap-8 lg:gap-16 mx-auto px-4 lg:px-32 py-8 lg:py-16 place-content-center w-fit'>
        <div className='container py-4 lg:py-16 text-left lg:col-span-2 col-span-full max-w-xl'>
          <FadeInOnScroll direction='right'>
            <h2 className='text-[30px] lg:text-[60px] font-medium mb-6 text-[#42a394] uppercase tracking-wide'>
              Kamilia Downtown Langley City
            </h2>
            <Separator className='my-8 bg-[#93624f]' />
            <p className='text-xl text-[#2f2f2f] mb-2 md:mb-12 font-medium font-["Arapey"]'>
              Kamilia redefines modern living with a seamless blend of
              convenience and comfort. Discover spacious 1 Bed + Flex, 2 Bed +
              Flex, and 2 Bed + Den homes located in an amenity-rich
              neighbourhood and just steps from the future Langley Skytrain
              station. Residents will enjoy unmatched accessibility to local
              amenities in the heart of Downtown Langley.
            </p>
          </FadeInOnScroll>
        </div>

        <div className='container px-4 lg:py-16 text-center lg:col-span-3 col-span-full max-w-3xl relative'>
          <FadeInOnScroll direction='down'>
            <Image
              src='/images/Blossom-Living01.jpg'
              alt='living room photo'
              width={1024}
              height={635}
              className='object-contain w-full border-l-4 md:border-l-8 border-[#93624f]'
            />
          </FadeInOnScroll>
          <div className='container max-w-md absolute -bottom-28 right-0 w-2/3 md:w-fit'>
            <FadeInOnScroll direction='up'>
              <Image
                src='/images/Blossom-Bedroom-1024x768.jpg'
                alt='bedroom photo'
                width={1024}
                height={768}
                className='object-contain overflow-visible'
              />
            </FadeInOnScroll>
          </div>
        </div>
      </div>

      <div className='bg-[#fcf9f7] text-[#42a394] py-20 px-4 text-center min-h-[378px] uppercase font-semibold tracking-wide'>
        <div className='max-w-[1360px] container md:flex items-center justify-evenly gap-8 mx-auto space-y-10'>
          <div>
            <p className='text-8xl font-medium font-["Arapey"]'>
              <AnimatedText type='countup' target={171} easing='easeOut' />
            </p>
            <h6 className='text-sm text-gray-500'>Homes</h6>
          </div>
          <div>
            <p className='text-8xl font-medium font-["Arapey"]'>
              <AnimatedText
                type='typewriter'
                text='1-2'
                speed={300}
                startWithFirstChar
              />
            </p>
            <h6 className='text-sm text-gray-500'>Bedroom + den residences</h6>
          </div>
          <div>
            <p className='text-8xl font-medium font-["Arapey"]'>
              <AnimatedText type='countup' target={2027} easing='easeOut' />
            </p>
            <h6 className='text-sm text-gray-500'>Estimated completion</h6>
          </div>
        </div>
      </div>
    </section>
  );
}
