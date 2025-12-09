"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import Link from 'next/link';

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-accent/50 border-t">
      <div className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <Link href="/" className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <Heart className="text-primary w-7 h-7" />
              <h1 className="text-2xl font-headline font-bold text-gray-800">
                Pernikahan Impian
              </h1>
            </Link>
            <p className="text-muted-foreground">Mewujudkan hari pernikahan paling berkesan dalam hidup Anda.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 font-headline">Tautan Cepat</h4>
            <ul className="space-y-2">
              <li><Link href="/#inspirasi" className="text-muted-foreground hover:text-primary">Inspirasi</Link></li>
              <li><Link href="/#testimoni" className="text-muted-foreground hover:text-primary">Testimoni</Link></li>
              <li><Link href="/#pemesanan" className="text-muted-foreground hover:text-primary">Pemesanan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 font-headline">Hubungi Kami</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Email: kontak@pernikahanimpian.com</li>
              <li>Telepon: (021) 123-4567</li>
              <li>Jl. Impian No. 123, Jakarta</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-center text-muted-foreground">
          <p>&copy; {year} Pernikahan Impian. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
