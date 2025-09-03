'use client';

export default function ErrorPage() {
  return (
    <main>
      <section className='relative w-full h-screen overflow-hidden'>
        <video
          autoPlay
          loop
          muted
          playsInline
          className='absolute top-0 left-0 w-full h-full object-cover z-[-1]'
        >
          <source src='/media/Kamilia.mp4' type='video/mp4' />
          Your browser does not support the video tag.
        </video>
        <div className='flex min-h-screen flex-col items-center justify-center p-4'>
          <div className='w-full max-w-md rounded-lg bg-white p-8 shadow-md'>
            <h2 className='text-center text-2xl font-bold text-gray-800'>
              <p>Sorry, something went wrong</p>
            </h2>
          </div>
        </div>
      </section>
    </main>
  );
}
