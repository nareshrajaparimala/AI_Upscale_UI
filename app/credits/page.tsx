import CreditPurchase from "@/components/credits/CreditPurchase";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export default async function CreditsPage() {
  const supabase = createServerComponentClient({ cookies });
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-background">
      <CreditPurchase userEmail={user?.email} />
    </div>
  );
}