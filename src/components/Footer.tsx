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
        <p>&copy; {year} Wedding Bliss Planner. All rights reserved.</p>
        <p className="text-sm mt-2">Crafted with love for your special day.</p>
      </div>
    </footer>
  );
}
