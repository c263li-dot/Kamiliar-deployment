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

export default function RegisterPageForm() {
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
    <section
      id='register'
      className='w-full h-full px-8 md:px-32 py-20 md:py-26 bg-white text-left flex justify-center text-[#2f2f2f] overflow-x-hidden'
    >
      <div className='py-20 md:py-32 w-full'>
        <form onSubmit={handleSubmit} className='mx-auto space-y-2'>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='text'
              name='firstName'
              placeholder='First Name'
              value={formData.firstName}
              onChange={handleChange}
              required
              className='!text-xl placeholder:text-sm placeholder:text-[#2f2f2f]/85 placeholder:font-medium font-medium h-[48px] bg-[#fafafa] font-["Arapey"]'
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
              className='!text-xl placeholder:text-sm placeholder:text-[#2f2f2f]/85 placeholder:font-medium font-medium h-[48px] bg-[#fafafa] font-["Arapey"]'
            />
          </div>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='tel'
              name='phone'
              placeholder='Phone Number'
              value={formData.phone}
              onChange={handleChange}
              required
              className='!text-xl placeholder:text-sm placeholder:text-[#2f2f2f]/85 placeholder:font-medium font-medium h-[48px] bg-[#fafafa] font-["Arapey"]'
            />
          </div>
          <div className='border-b border-white focus-within:border-none'>
            <Input
              type='email'
              name='email'
              placeholder='Your Email'
              value={formData.email}
              onChange={handleChange}
              required
              className='!text-xl placeholder:text-sm placeholder:text-[#2f2f2f]/85 placeholder:font-medium font-medium h-[48px] bg-[#fafafa] font-["Arapey"]'
            />
          </div>

          <div className='border-b border-white'>
            <Select
              onValueChange={handleSelectChange}
              value={formData.interest}
            >
              <SelectTrigger className='data-[placeholder]:text-sm data-[placeholder]:text-[#2f2f2f]/85 placeholder:font-medium font-medium !h-[48px] w-full bg-[#fafafa] font-["Arapey"]'>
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

          <div className='flex items-center space-x-2 py-2'>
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

          <div className='flex items-center space-x-2'>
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

          <div className='text-right'>
            <Button
              type='submit'
              variant='ghost'
              className='inline-block hover:text-white px-6 py-3 h-fit transition-colors uppercase hover:bg-[#42a394] border border-[#42a394] text-[10px] tracking-[2px] font-semibold'
            >
              Register
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
