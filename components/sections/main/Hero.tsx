import Image from 'next/image';

export default function Hero() {
  return (
    <section className='relative w-full h-screen overflow-x-hidden'>
      <video
        autoPlay
        loop
        muted
        playsInline
        poster='/images/Blossom-Living01.jpg'
        className='absolute top-0 left-0 w-full h-full object-cover z-[-1]'
      >
        <source src='/media/Kamilia.mp4' type='video/mp4' />
        <img
          src='/images/Blossom-Living01.jpg'
          alt='Kamilia 品牌背景视频，展示现代生活理念'
          className='absolute top-0 left-0 w-full h-full object-cover z-[-1]'
        />
        <p>您的浏览器不支持视频播放，请查看Kamilia的品牌图片。</p>
      </video>

      <div className='relative z-1 flex flex-col items-center justify-center h-full text-white text-center px-4'>
        <div className='w-[120px]'>
          <Image
            src='/images/Group-5.png'
            alt='Kamilia Langley Logo'
            width={120}
            height={120}
            priority
            className='object-contain animate-fade-in-slide-down pb-3'
          />
        </div>
        <h1 className='text-5xl md:text-[120px] font-normal uppercase tracking-[7.2px] animate-fade-in-slide-up mt-1'>
          Kamilia
        </h1>
        <p className='text-normal md:text-xl uppercase tracking-[5px] text-[#eda574] animate-fade-in-slide-up'>
          Redefining Modern living
        </p>
      </div>

      <div className='absolute top-0 left-0 w-full h-full bg-black/40 z-0' />
    </section>
  );
}
