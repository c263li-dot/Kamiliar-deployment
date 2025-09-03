import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import RegisterFormInCommonPage from '@/components/sections/common/RegisterForm';
import { Separator } from '@/components/ui/separator';
import { BookOpenIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ResidencesPage() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-between'>
      {/* hero in residences page */}
      <section className='relative bg-[#accfbe] w-full py-30 lg:py-40 h-[600px] md:h-[1100px] z-[-1]'>
        <FadeInOnScroll direction='right'>
          <div className='container px-4 md:px-18 text-left'>
            <h1 className='text-[40px] md:text-[120px] font-normal tracking-[7.2px] leading-tight mb-4 text-white uppercase z-1'>
              The Residences
            </h1>
          </div>
        </FadeInOnScroll>
        <div className='absolute md:bottom-[100px] right-0 md:w-2/3 md:h-[768px] z-[-1]'>
          <Image
            src='/images/Living-02.jpg'
            alt='Kamilia Langley Residences'
            width={1024}
            height={768}
            className='w-full h-full object-contain'
          />
        </div>
      </section>

      <section className='w-full py-12 md:py-24 lg:py-32 max-w-[1420px] mx-auto overflow-x-hidden'>
        <div className='container px-4 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mx-auto'>
          <FadeInOnScroll direction='right'>
            <div>
              <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase'>
                Your Home. Your Sanctuary.
              </h2>
              <Separator className='my-4 md:my-8 md:mb-8 w-full h-2 bg-[#93624f]' />
            </div>
          </FadeInOnScroll>
          <FadeInOnScroll direction='left'>
            <p className='max-w-3xl mx-auto text-[20px] text-[#2f2f2f] leading-relaxed'>
              Discover modern living spaces thoughtfully designed for comfort,
              style, and functionality. Kamilia’s residences offer a choice of
              serene, light-filled homes that blend timeless design with
              contemporary finishes. Whether you prefer the bright, tranquil
              ambiance of the Blossom colour scheme or the warm, sophisticated
              tones of Harvest, each home is crafted to complement your
              lifestyle. From elegant kitchens to inviting living areas, every
              detail reflects a commitment to quality and effortless urban
              living.
            </p>
          </FadeInOnScroll>
        </div>

        {/* photos tiles */}
        <div className='container px-4 lg:px-0 pt-12 md:pt-24 mx-auto'>
          <div className='columns-1 sm:columns-2 lg:columns-3 gap-6'>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/KAMILIA-BEIGE-living-2-20250306-072219.jpg'
                alt='Living Room 1'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Blossom-Kitchen02-scaled.jpg'
                alt='Kitchen'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/HARVEST-CLOSET-scaled.jpg'
                alt='Closet'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Living-02-2.jpg'
                alt='Living Room 8'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/KAMILIA-BEIGE-living-7-20250222-051926-scaled.jpg'
                alt='Living Room 2'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/KAMILIA-BEIGE-living-4-20250222-061511-scaled.jpg'
                alt='Living Room 4'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Living-04.jpg'
                alt='Living Room 6'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Living-03-scaled.jpg'
                alt='Living Room 7'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/KAMILIA-BEIGE-living-6-20250222-051926-scaled.jpg'
                alt='Living Room 3'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>

            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Blossom-Bedroom-1.jpg'
                alt='Bedroom'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Blossom-Living01-1.jpg'
                alt='Living Room 5'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>

            <div className='relative w-full overflow-hidden rounded-lg shadow-lg mb-8 break-inside-avoid-column'>
              <Image
                src='/images/Kitchen-02-scaled.jpg'
                alt='Kitchen 2'
                width={400}
                height={300}
                className='w-full h-auto transition-transform duration-300 hover:scale-105'
              />
            </div>
          </div>
        </div>
      </section>

      <Separator className='bg-[#93624f] mx-auto w-full' />

      {/* features & finishes */}
      <section className='w-full py-12 md:py-20 max-w-[1420px] mx-auto overflow-x-hidden'>
        <div className='container px-4 md:px-0 mx-auto'>
          <FadeInOnScroll direction='down'>
            <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase text-center'>
              Features & Finishes
            </h2>
          </FadeInOnScroll>

          <div className='grid grid-cols-1 gap-y-20 md:flex justify-between md:[&>*:first-child]:pr-12 md:[&>*:last-child]:pl-12 md:[&>*:not(:first-child):not(:last-child)]:px-12 md:divide-x divide-[#42a394] mt-20 md:mt-32'>
            <div className='mx-auto'>
              <FadeInOnScroll direction='down'>
                <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center'>
                  Green Living Made Simple
                </h3>
              </FadeInOnScroll>
              <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                <li>
                  One EV-ready parking spot included with each home, with
                  additional parking available for purchase.
                </li>
                <li>
                  EV charging stations at visitor parking stalls for convenient,
                  sustainable travel.
                </li>
                <li>
                  Dedicated bike storage rooms, bike repair area, and pet
                  washing stations for your convenience.
                </li>
              </ul>
            </div>

            <div>
              <FadeInOnScroll direction='down'>
                <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center'>
                  Warm & Welcoming Interiors
                </h3>
              </FadeInOnScroll>
              <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                <li>
                  Generous balconies that blend indoor and outdoor living,
                  perfect for enjoying fresh air and sunshine.
                </li>
                <li>
                  Large windows that fill your home with natural light, creating
                  a bright and cheerful atmosphere.
                </li>
                <li>Comfortable ~9’ ceilings for a spacious, open feel.</li>
                <li>Durable and easy-to-maintain vinyl flooring throughout.</li>
                <li>
                  Energy Recovery Ventilation (ERV) system to keep your home
                  filled with fresh, clean air.
                </li>
                <li>
                  Contemporary white blinds on all exterior windows, offering
                  both style and privacy.
                </li>
                <li>
                  Spacious in-suite storage room creates more possibilities for
                  daily life.
                </li>
                <li>
                  Split-system air conditioning and baseboard heating included
                  in every unit.
                </li>
                <li>
                  Full-size front-load LG washer and dryer for easy laundry
                  days.
                </li>
              </ul>
            </div>

            <div>
              <FadeInOnScroll direction='down'>
                <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center'>
                  A Life in Balance
                </h3>
              </FadeInOnScroll>
              <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                <li>
                  Modern, welcoming architecture with thoughtful design,
                  inspired by the charm of Kamilia.
                </li>
                <li>
                  Practical and livable floor plans designed for everyday
                  living, featuring private outdoor spaces for every home.
                </li>
                <li>
                  Easy, eco-friendly access to work, play, and the vibrant heart
                  of Langley Downtown.
                </li>
                <li>Open lawn for relaxation and recreation.</li>
                <li>
                  Children’s playground and secure dog off-leash area create
                  more space for families.
                </li>
                <li>
                  Beautifully landscaped cherry blossom garden and green spaces.
                </li>
              </ul>
            </div>

            <div>
              <FadeInOnScroll direction='down'>
                <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center'>
                  Community Amenities
                </h3>
              </FadeInOnScroll>
              <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                <li>
                  A fully-equipped fitness centre with cardio machines, weight
                  training zone, and stretching area.
                </li>
                <li>
                  A social lounge with dining and gathering areas, complete with
                  comfortable seats and study space.
                </li>
                <li>
                  A dedicated meeting room for strata gatherings, work, or
                  study.
                </li>
                <li>
                  A public patio and community garden, perfect for social
                  gatherings or quiet moments of relaxation.
                </li>
              </ul>
            </div>
          </div>

          <div className='mt-24 flex-col md:flex-row flex gap-20 md:mt-36'>
            <FadeInOnScroll direction='right'>
              <div className='flex-1'>
                <FadeInOnScroll direction='down'>
                  <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center md:text-left'>
                    Practical Kitchen
                  </h3>
                </FadeInOnScroll>
                <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                  <li>
                    Featuring a sizable single-bowl under-mount sink and a sleek
                    pull-down faucet.
                  </li>
                  <li>
                    Durable engineered quartz countertops and tile backsplash
                    for a clean, modern look.
                  </li>
                  <li>
                    LED under-cabinet lighting for a bright and functional
                    workspace.
                  </li>
                  <li>
                    &quot;Fully integrated, full-size kitchen appliances for a
                    seamless and functional space:&quot;
                  </li>
                  <li>Spacious LG fridge.</li>
                  <li>
                    Full-size slide-in range or cooktop with wall oven (in
                    select suites).
                  </li>
                  <li>Elegant hood fan.</li>
                  <li>LG dishwasher and microwave.</li>
                  <li>
                    Full-function pull-out pantry in select suites for maximum
                    storage and convenience.
                  </li>
                </ul>
              </div>
            </FadeInOnScroll>
            <FadeInOnScroll direction='left'>
              <div className='flex-1'>
                <Image
                  src='/images/KAMILIA-BEIGE-living-4-20250306-061358-scaled.jpg'
                  alt='Living Room 4'
                  width={400}
                  height={300}
                  className='w-full h-auto transition-transform duration-300 hover:scale-105'
                />
              </div>
            </FadeInOnScroll>
          </div>

          <div className='mt-24 flex-col md:flex-row flex gap-20 md:mt-36'>
            <FadeInOnScroll direction='right'>
              <div className='flex-1'>
                <Image
                  src='/images/Blossom-Bathroom.jpg'
                  alt='Living Room 3'
                  width={400}
                  height={300}
                  className='w-full h-auto transition-transform duration-300 hover:scale-105'
                />
              </div>
            </FadeInOnScroll>
            <FadeInOnScroll direction='left'>
              <div className='flex-1'>
                <FadeInOnScroll direction='down'>
                  <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center md:text-left'>
                    Relaxing Bathrooms
                  </h3>
                </FadeInOnScroll>
                <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                  <li>
                    Well-designed bathrooms that combine practicality with a
                    touch of style.
                  </li>
                  <li>
                    Spacious vanities with surface-mount medicine cabinets for
                    extra storage.
                  </li>
                  <li>
                    Durable quartz countertops with under-mount sinks and sleek
                    matte black fixtures.
                  </li>
                  <li>
                    Water-saving, dual-flush toilets for an eco-friendly touch.
                  </li>
                  <li>
                    Easy-to-clean tile flooring that adds a fresh, clean look.
                  </li>
                  <li>
                    Carefully selected bathtubs or shower trays in each suite,
                    designed for everyday comfort.
                  </li>
                </ul>
              </div>
            </FadeInOnScroll>
          </div>

          <div className='mt-24 md:mt-36 flex-col gap-20 md:gap-0 md:flex-row flex md:[&>*:first-child]:pr-12 md:[&>*:last-child]:pl-12 md:[&>*:not(:first-child):not(:last-child)]:px-12 md:divide-x divide-[#42a394]'>
            <div className='flex-1'>
              <FadeInOnScroll direction='down'>
                <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center'>
                  Smart Home Technology
                </h3>
              </FadeInOnScroll>
              <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                <li>
                  Smart intercom console for seamless communication and access.
                </li>
                <li>
                  Secured mailbox and smart package delivery system, linked to
                  your mobile phone for convenience.
                </li>
                <li>Smart access control for secure building entry.</li>
                <li>
                  Surveillance system with secure monitoring and cameras at all
                  access points.
                </li>
                <li>
                  Enhanced private security cameras for ground-level suites,
                  linked directly to your phone.
                </li>
              </ul>
            </div>

            <div className='flex-1'>
              <FadeInOnScroll direction='down'>
                <h3 className='text-[16px] tracking-[4px] lg:text-[20px] lg:tracking-[5px] font-semibold mb-4 text-[#42a394] uppercase text-center'>
                  Peace of Mind
                </h3>
              </FadeInOnScroll>
              <ul className='list-disc list-outside text-[#2f2f2f] font-["Arapey"] text-[20px] font-normal space-y-2 px-4 md:px-0'>
                <li>
                  Hard-wired smoke detectors, fire sprinklers, and carbon
                  monoxide monitoring systems for your safety.
                </li>
                <li>
                  Camera-monitored garage gates for secure vehicle access.
                </li>
                <li>
                  Secure FOB access control system for building and amenities.
                </li>
                <li>
                  Secured underground parking and storage for added convenience.
                </li>
                <li>
                  2-5-10 Year Home Warranty Insurance and Deposit Protection
                  Insurance for long-term peace of mind.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className='w-full py-12 md:py-24 lg:py-32 bg-[#42a394] text-white mx-auto overflow-x-hidden'>
        <div className='container px-4 md:px-6 text-center mx-auto flex flex-col items-center justify-center'>
          <FadeInOnScroll direction='down'>
            <div className='flex items-center justify-center w-[75px] h-[75px] border border-[#accfbe] rounded-full p-2'>
              <BookOpenIcon className='text-[#accfbe] stroke-1 w-full h-full p-2' />
            </div>
          </FadeInOnScroll>
          <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-white mb-8 uppercase'>
            Register Today
          </h2>
          <p className='max-w-3xl mx-auto text-[20px] text-white leading-relaxed mb-8 font-["Arapey"] font-medium'>
            Register today to view the layouts and floorplans for Kamilia
            Langley.
          </p>
          <FadeInOnScroll direction='up'>
            <Link href='#register' className='border border-white p-1 block'>
              <p className='border border-white/60 hover:border-white p-3 px-5 text-[10px] tracking-widest font-bold transition-all duration-300 uppercase'>
                Register
              </p>
            </Link>
          </FadeInOnScroll>
        </div>
      </section>

      <RegisterFormInCommonPage />
    </main>
  );
}
