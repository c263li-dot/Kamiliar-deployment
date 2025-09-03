import { login } from './actions';

export default function LoginPage() {
  return (
    <main>
      <section className='relative w-full h-screen overflow-hidden'>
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

        <div className='flex min-h-screen flex-col items-center justify-center p-4'>
          <div className='w-full max-w-md rounded-lg bg-white p-8 pb-12 shadow-md'>
            <h2 className='mb-6 text-center text-2xl font-bold text-gray-800'>
              Sales Login
            </h2>
            <form className='space-y-4'>
              <div>
                <label
                  htmlFor='email'
                  className='mb-1 block text-sm font-medium text-gray-700'
                >
                  Email:
                </label>
                <input
                  id='email'
                  name='email'
                  type='email'
                  required
                  className='w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200'
                />
              </div>
              <div>
                <label
                  htmlFor='password'
                  className='mb-1 block text-sm font-medium text-gray-700'
                >
                  Password:
                </label>
                <input
                  id='password'
                  name='password'
                  type='password'
                  required
                  className='w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200'
                />
              </div>
              <button
                formAction={login}
                className='w-full rounded-md bg-[#93624f] px-4 py-2 text-white hover:bg-[#93624f]/75 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 uppercase'
              >
                Log in
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
