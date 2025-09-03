'use server';

import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}

export async function getLeads() {
  const supabase = await createClient();
  const { data, error } = await supabase.from('leads').select('*');
  if (error) {
    redirect('/error');
  }
  return data;
}

export async function handleSearch(formData: FormData) {
  const searchQuery = formData.get('query');
  redirect(`/sales-portal?query=${searchQuery}`);
}

export async function handleClear() {
  redirect('/sales-portal');
}

export async function updateContactedStatus(formData: FormData) {
  const leadId = formData.get('id');
  const supabase = await createClient();

  const { error } = await supabase
    .from('leads')
    .update({ contacted: true })
    .eq('id', leadId);

  if (error) {
    console.error('Error updating contacted status:', error);
  }
  redirect('/sales-portal');
}
