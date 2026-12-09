import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';

async function DashboardPage() {
    const session = await auth();
    if (!session) {
        redirect('/');
    }
  return (      
    <div>
        <h1>Dashboard</h1>
        <p>Welcome {session.user?.name}</p>
    </div>
  )
}

export default DashboardPage