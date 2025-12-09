import { Heart } from "lucide-react";

export function Header() {
  return (
    <header className="py-6 px-4 md:px-6 bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Heart className="text-primary w-8 h-8" />
          <h1 className="text-3xl font-headline font-bold text-gray-800">
            Perencana Pernikahan Impian
          </h1>
        </div>
      </div>
    </header>
  );
}
