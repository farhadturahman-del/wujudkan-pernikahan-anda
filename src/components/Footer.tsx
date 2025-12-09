"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-accent/50 py-6 mt-16">
      <div className="container mx-auto text-center text-muted-foreground">
        <p>&copy; {year} Perencana Pernikahan Impian. Semua hak dilindungi.</p>
        <p className="text-sm mt-2">Dibuat dengan cinta untuk hari istimewa Anda.</p>
      </div>
    </footer>
  );
}
