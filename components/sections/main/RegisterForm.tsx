'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interest: '',
    isRealtorWorking: false,
    isRealtor: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      interest: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const supabase = createClient();

      const { data, error } = await supabase.from('leads').insert([
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          interested_in: formData.interest,
          has_realtor: formData.isRealtorWorking,
          is_realtor: formData.isRealtor,
          contacted: false,
        },
      ]);

      if (error) {
        console.error('Error inserting data:', error);
        alert(`注册失败：${error.message}`);
      } else {
        alert('Thank you for registering! We will be in touch soon.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          interest: '',
          isRealtorWorking: false,
          isRealtor: false,
        });
      }
    } catch (e) {
      console.error('An unexpected error occurred:', e);
      alert('发生未知错误，请稍后再试。');
    }
  };

  return (
    <section className='py-32 sm:px-6 lg:px-12 text-white text-left bg-[url(/images/KAMILIA-BEIGE-living-2-20250306-072219.jpg)] bg-fixed bg-cover bg-center flex justify-center overflow-x-hidden'>
      <div className='container bg-[#accfbe] px-12 lg:px-32 py-12 max-w-[952px]'>
        <h3 className='text-[26px] lg:text-[30px] tracking-[7.5px] font-medium mb-16 uppercase lg:leading-[36px] text-center'>
          Register today{' '}
          <span className='hidden lg:inline'>
            to receive exclusive access, floorplans, pricing, and launch
            details.
          </span>
        </h3>
        <form onSubmit={handleSubmit} className='max-w-xl mx-auto space-y-6'>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='text'
              name='firstName'
              placeholder='First Name'
              value={formData.firstName}
              onChange={handleChange}
              required
              className='!text-xl placeholder:text-sm text-white placeholder:uppercase placeholder:text-white/85 placeholder:font-medium font-medium border-none shadow-none border-white focus-visible:ring-0'
            />
          </div>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='text'
              name='lastName'
              placeholder='Last Name'
              value={formData.lastName}
              onChange={handleChange}
              required
              className='!text-xl placeholder:uppercase placeholder:text-sm text-white placeholder:text-white/85 placeholder:font-medium font-medium border-none shadow-none border-white focus-visible:ring-0'
            />
          </div>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='email'
              name='email'
              placeholder='Email'
              value={formData.email}
              onChange={handleChange}
              required
              className='!text-xl placeholder:uppercase placeholder:text-sm text-white placeholder:text-white/85 placeholder:font-medium font-medium border-none shadow-none border-white focus-visible:ring-0'
            />
          </div>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='tel'
              name='phone'
              placeholder='Phone'
              value={formData.phone}
              onChange={handleChange}
              required
              className='!text-xl placeholder:uppercase placeholder:text-sm text-white placeholder:text-white/85 placeholder:font-medium font-medium border-none shadow-none border-white focus-visible:ring-0'
            />
          </div>
          <div className='border-b border-white'>
            <Select
              onValueChange={handleSelectChange}
              value={formData.interest}
            >
              <SelectTrigger className='uppercase data-[placeholder]:text-sm text-white data-[placeholder]:text-white/85 placeholder:font-medium font-medium border-none shadow-none border-white focus-visible:ring-0'>
                <SelectValue placeholder='I am interested in' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='1-bedroom' className='text-lg'>
                  1 bedroom homes
                </SelectItem>
                <SelectItem value='2-bedroom' className='text-lg'>
                  2 bedroom homes
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='flex items-center space-x-2 uppercase'>
            <Checkbox
              id='isRealtorWorking'
              name='isRealtorWorking'
              checked={formData.isRealtorWorking}
              onCheckedChange={(checked) =>
                setFormData((prevData) => ({
                  ...prevData,
                  isRealtorWorking: !!checked,
                }))
              }
              className='rounded-none **:data-[slot=checkbox-indicator]:bg-[#accfbe]'
            />
            <label
              htmlFor='isRealtorWorking'
              className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
            >
              I am working with a REALTOR
            </label>
          </div>

          <div className='flex items-center space-x-2 uppercase'>
            <Checkbox
              id='isRealtor'
              name='isRealtor'
              checked={formData.isRealtor}
              onCheckedChange={(checked) =>
                setFormData((prevData) => ({
                  ...prevData,
                  isRealtor: !!checked,
                }))
              }
              className='rounded-none **:data-[slot=checkbox-indicator]:bg-[#accfbe]'
            />
            <label
              htmlFor='isRealtor'
              className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
            >
              I am a REALTOR
            </label>
          </div>

          <Button
            type='submit'
            className='w-full cursor-pointer bg-[#accfbe] hover:bg-[#accfbe] border-2 border-white uppercase text-white text-sm tracking-widest font-bold px-6 py-5'
          >
            Register
          </Button>
        </form>
      </div>
    </section>
  );
}
