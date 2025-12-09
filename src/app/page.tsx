import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookingForm } from "@/components/BookingForm";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { attireData } from "@/lib/data";

function Hero() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "attire-1");

  return (
    <div className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 p-4 animate-in fade-in-0 duration-1000">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold drop-shadow-2xl">
          Wujudkan Pernikahan Impian Anda
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-lg">
          Dari gaun pengantin yang memukau hingga riasan wajah yang sempurna, kami membantu Anda menciptakan hari yang tak terlupakan.
        </p>
      </div>
    </div>
  );
}

function InspirationGallery() {
  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);
  const categories = ['Tradisional', 'Mempelai Wanita', 'Mempelai Pria'];

  return (
    <section id="inspirasi" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-semibold text-gray-800">Galeri Inspirasi</h2>
          <p className="mt-2 text-lg text-muted-foreground">Temukan gaya yang sempurna untuk hari istimewa Anda.</p>
        </div>
        {categories.map(category => (
          <div key={category} className="mb-12">
            <h3 className="text-2xl font-headline font-semibold text-gray-700 mb-6">{category}</h3>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {attireData.filter(item => item.type === category).map((attire) => {
                   const image = getImage(attire.imageId);
                   return (
                    <CarouselItem key={attire.id} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <Card className="overflow-hidden group">
                          <CardContent className="flex aspect-[3/4] items-center justify-center p-0 relative">
                             {image && (
                                <Image
                                  src={image.imageUrl}
                                  alt={image.description}
                                  data-ai-hint={image.imageHint}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
                              <div className="absolute bottom-0 left-0 p-4">
                                <h4 className="font-headline text-xl text-white font-semibold">{attire.name}</h4>
                                <p className="text-sm text-white/80">Rp{attire.price.toLocaleString('id-ID')}</p>
                              </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  )}
                )}
              </CarouselContent>
              <CarouselPrevious className="ml-14" />
              <CarouselNext className="mr-14" />
            </Carousel>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Rina & Doni",
      quote: "Tim Perencana Pernikahan Impian benar-benar mewujudkan impian kami. Gaun dan riasannya sempurna, melebihi ekspektasi kami!",
      image: "https://images.unsplash.com/photo-1542327897-4141b359e241?w=500&q=80",
      hint: "happy couple"
    },
    {
      name: "Sari & Adi",
      quote: "Pelayanannya luar biasa dari awal hingga akhir. Mereka sangat memperhatikan detail dan membuat kami merasa istimewa.",
      image: "https://images.unsplash.com/photo-1597835492473-0498ac0b4a45?w=500&q=80",
      hint: "wedding photo"
    },
     {
      name: "Lina & Bayu",
      quote: "Penata riasnya sangat profesional dan berbakat. Saya merasa seperti seorang ratu di hari pernikahan saya. Terima kasih banyak!",
      image: "https://images.unsplash.com/photo-1595753954308-3e4b373ef59e?w=500&q=80",
      hint: "bride portrait"
    },
  ];

  return (
    <section id="testimoni" className="py-16 md:py-24 bg-accent/50">
       <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-semibold text-gray-800">Apa Kata Mereka</h2>
            <p className="mt-2 text-lg text-muted-foreground">Kisah sukses dari pasangan bahagia kami.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="flex flex-col items-center text-center p-0">
                <Image 
                  src={testimonial.image}
                  alt={`Potret ${testimonial.name}`}
                  data-ai-hint={testimonial.hint}
                  width={80}
                  height={80}
                  className="rounded-full object-cover w-20 h-20 mb-4 border-4 border-white shadow-md"
                />
                <div className="flex gap-0.5 text-primary mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <blockquote className="text-muted-foreground italic mb-4">"{testimonial.quote}"</blockquote>
                <p className="font-semibold font-headline text-lg text-gray-800">{testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <InspirationGallery />
        <Testimonials />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
