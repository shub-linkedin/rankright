import { Feather } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="text-center">
      <div className="inline-flex items-center gap-3 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-2">
        <Feather className="w-5 h-5" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
          RankRight
        </h1>
      </div>
      <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
        Enter a keyword and our AI will perform SERP analysis, generate an SEO-optimized outline, and write a complete article to help you outrank your competitors.
      </p>
    </header>
  );
}
