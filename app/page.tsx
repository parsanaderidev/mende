import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PeriodicTable } from "@/components/table/PeriodicTable";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <PeriodicTable />
      </main>
      <Footer />
    </>
  );
}
