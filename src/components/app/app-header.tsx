import { Feather, Sparkles } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="text-center">
      <div className="inline-flex items-center gap-3 bg-secondary text-secondary-foreground border border-border rounded-full px-4 py-2">
        <Sparkles className="w-6 h-6 text-primary" />
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 text-transparent bg-clip-text">
          RankRight
        </h1>
      </div>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Enter a keyword and our AI will perform SERP analysis, generate an SEO-optimized outline, and write a complete article to help you outrank your competitors.
      </p>
    </header>
  );
}
