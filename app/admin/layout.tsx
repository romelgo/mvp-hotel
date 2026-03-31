import { createClient } from "@/lib/supabase/server";
import { AdminNavbar } from "@/app/components/admin/AdminNavbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const userPhotoUrl = user?.user_metadata?.avatar_url;
  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0];
  const userEmail = user?.email;

  return (
    <div className="bg-[#EEF6F6] font-sans text-[#19322F] min-h-screen flex flex-col antialiased">
      <AdminNavbar userPhotoUrl={userPhotoUrl} userName={userName} userEmail={userEmail} />
      {children}
    </div>
  );
}
