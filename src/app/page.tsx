import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookingForm } from "@/components/BookingForm";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'attire-1');

  return (
    <div className="relative h-[50vh] md:h-[60vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint="wedding couple"
          fill
          className="object-cover object-center"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 p-4 animate-in fade-in-0 duration-1000">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold drop-shadow-lg">
          Pernikahan Impian Anda, Terwujud
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
          Temukan pakaian dan penata rias yang sempurna untuk hari istimewa Anda. Mulai rencanakan di bawah ini.
        </p>
      </div>
    </div>
  );
}


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
