import { Heart } from "lucide-react";
import Link from 'next/link';
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="py-3 px-4 md:px-6 bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Heart className="text-primary w-8 h-8" />
          <h1 className="text-2xl md:text-3xl font-headline font-bold text-gray-800">
            Pernikahan Impian
          </h1>
        </Link>
        <nav className="hidden md:flex gap-4 items-center">
          <Link href="/#inspirasi" className="text-lg font-medium text-gray-600 hover:text-primary transition-colors">Inspirasi</Link>
          <Link href="/#testimoni" className="text-lg font-medium text-gray-600 hover:text-primary transition-colors">Testimoni</Link>
          <Link href="/#pakaian" className="text-lg font-medium text-gray-600 hover:text-primary transition-colors">Pakaian</Link>
          <Link href="/#penata-rias" className="text-lg font-medium text-gray-600 hover:text-primary transition-colors">Penata Rias</Link>
          <Button asChild>
             <Link href="/#pemesanan">Pesan Sekarang</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
