import { auth } from "@/auth";
import NavbarClient from "./Navbar.client";

export default async function NavbarServer() {
  const session = await auth();

  const user = session?.user
    ? {
        id: (session.user as any).id as string,
        email: session.user.email!,
        name: session.user.name ?? null,
        role: (session.user as any).role as "USER" | "ADMIN",
      }
    : null;

  return <NavbarClient initialUser={user} />;
}
