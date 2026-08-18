import { GeneratorForm } from "@/components/generator-form";
import { getCurrentUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return <GeneratorForm user={user} />;
}
