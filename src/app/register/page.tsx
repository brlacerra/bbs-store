import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import RegisterForm from "./registerForm";

export const metadata = { title: "Registrar — BBS Store" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/");
  }

  const sp = await searchParams;            
  const redirectTo = sp?.redirect || "/";
  return (
    <main className="relative min-h-[100svh] overflow-hidden">
      <Image
        src="/BBS/background.jpg"
        alt=""
        fill
        priority
        className="object-cover blur-sm scale-105"
        aria-hidden
      />
      <div className="absolute inset-0 bg-white/40" aria-hidden />

      <section className="relative mx-auto flex min-h-[100svh] items-center justify-center p-4">
        <div className="w-full max-w-md border bg-white/95 shadow-2xl">
          <div className="px-8 pt-7 pb-3">
            <h1 className="text-center text-2xl font-semibold tracking-wide">REGISTRAR</h1>
          </div>
          <div className="px-8 pb-8">
            <RegisterForm/>
          </div>
        </div>
      </section>
    </main>
  );
}
