import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff] via-[#dcd6f7] to-[#c3bef0] text-black">
      
      <Navbar />
      <Hero />

      {/* Floating Buttons */}
      <div className="fixed right-6 bottom-6 flex flex-col gap-3">
        <button className="bg-white px-4 py-2 rounded-lg shadow-md text-sm">
          Get it for FREE
        </button>
        <button className="bg-white px-4 py-2 rounded-lg shadow-md text-sm">
          Made in Framer
        </button>
      </div>

    </main>
  );
}