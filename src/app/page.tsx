import Header from "@/components/main/Header";
import Hero from "@/components/main/Hero";
import QuickMenu from "@/components/main/QuickMenu";
import AiFaceAnalysis from "@/components/main/AiFaceAnalysis";
import OnlyRounz from "@/components/main/OnlyRounz";
import NewCollection from "@/components/main/NewCollection";
import Footer from "@/components/main/Footer";
import { getMainData } from "@/lib/products";

export default async function Home() {
  const { onlyRounz, newIn } = await getMainData();

  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
        <QuickMenu />
        <AiFaceAnalysis />
        <OnlyRounz tabs={onlyRounz} />
        <NewCollection items={newIn} />
      </main>
      <Footer />
    </div>
  );
}
