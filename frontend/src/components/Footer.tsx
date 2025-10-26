import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>© 2025. Dibuat dengan</span>
            <Heart className="h-4 w-4 fill-primary text-primary" />
            <span>menggunakan</span>
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <span>Platform edukasi berbasis blockchain</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
