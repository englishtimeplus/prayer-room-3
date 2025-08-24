import { Header } from "@/components/header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background min-h-screen">
      <main className="flex-1">{children}</main>
    </div>
  );
}
