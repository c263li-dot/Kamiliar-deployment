import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import { Button } from '@/components/ui/button';
import {
  logout,
  handleSearch,
  handleClear,
  updateContactedStatus,
} from './actions';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

interface Lead {
  id: string;
  created_at: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  interested_in: string;
  has_realtor: boolean;
  is_realtor: boolean;
  contacted: boolean;
}

interface SalesPortalPageProps {
  searchParams: Promise<{
    page?: string;
    query?: string;
  }>;
}

export default async function SalesPortalPage({
  searchParams,
}: SalesPortalPageProps) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect('/login');
  }

  const currentPage = parseInt((await searchParams).page || '1');
  const itemsPerPage = 20;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage - 1;
  const searchQuery = (await searchParams).query || '';

  let queryBuilder = supabase.from('leads').select('*', { count: 'exact' });

  if (searchQuery) {
    queryBuilder = queryBuilder.or(
      `first_name.ilike.%${searchQuery}%,last_name.ilike.%${searchQuery}%,email.ilike.%${searchQuery}%,phone.ilike.%${searchQuery}%`
    );
  }

  const {
    data: leads,
    error: leadsError,
    count,
  } = await queryBuilder.range(startIndex, endIndex);

  if (leadsError) {
    console.error('Error fetching leads:', leadsError);
  }

  const totalPages = count ? Math.ceil(count / itemsPerPage) : 0;

  return (
    <main className='container mx-auto py-10'>
      <h1 className='text-2xl font-bold mb-4'>Sales Portal</h1>
      <p className='mb-4'>Hi, {data.user.email}</p>
      <form action={logout} className='mb-8'>
        <Button>Log Out</Button>
      </form>

      <form action={handleSearch} className='flex items-center py-4'>
        <Input
          placeholder='Search name, email, or phone...'
          defaultValue={searchQuery}
          className='max-w-sm'
          name='query'
        />
        <Button type='submit' className='ml-2'>
          Search
        </Button>
        <Button type='submit' formAction={handleClear} className='ml-2'>
          Clear
        </Button>
      </form>

      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Last Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Interested in</TableHead>
              <TableHead>Has Realtor</TableHead>
              <TableHead>Is Realtor</TableHead>
              <TableHead>Contacted</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads?.length ? (
              leads.map((lead: Lead) => (
                <TableRow key={lead.id}>
                  <TableCell>{lead.id}</TableCell>
                  <TableCell>
                    {new Date(lead.created_at).toLocaleString()}
                  </TableCell>
                  <TableCell>{lead.first_name}</TableCell>
                  <TableCell>{lead.last_name}</TableCell>
                  <TableCell>{lead.phone}</TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell>{lead.interested_in}</TableCell>
                  <TableCell>{lead.has_realtor ? 'Y' : 'N'}</TableCell>
                  <TableCell>{lead.is_realtor ? 'Y' : 'N'}</TableCell>
                  <TableCell>
                    {lead.contacted ? (
                      'Y'
                    ) : (
                      <form action={updateContactedStatus}>
                        <input type='hidden' name='id' value={lead.id} />
                        <Button type='submit' size='sm'>
                          Mark as Contacted
                        </Button>
                      </form>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={10} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='flex items-center justify-end space-x-2 py-4'>
        <Link
          href={{
            pathname: '/sales-portal',
            query: {
              page: Math.max(1, currentPage - 1).toString(),
              query: searchQuery,
            },
          }}
          passHref
        >
          <Button variant='outline' size='sm' disabled={currentPage <= 1}>
            Previous
          </Button>
        </Link>
        <Link
          href={{
            pathname: '/sales-portal',
            query: {
              page: Math.min(totalPages, currentPage + 1).toString(),
              query: searchQuery,
            },
          }}
          passHref
        >
          <Button
            variant='outline'
            size='sm'
            disabled={currentPage >= totalPages}
          >
            Next
          </Button>
        </Link>
        <span className='text-sm text-muted-foreground'>
          Page {currentPage} of {totalPages}
        </span>
      </div>
    </main>
  );
}
