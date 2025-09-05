'use client';

import { useFormStatus } from 'react-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Wand2 } from 'lucide-react';

export function KeywordForm() {
  const { pending } = useFormStatus();

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <Input
        name="keyword"
        type="text"
        placeholder="e.g., 'best coffee makers 2024'"
        className="flex-grow text-base"
        required
        disabled={pending}
      />
      <Button 
        type="submit" 
        className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={pending}
      >
        <Wand2 className="mr-2 h-5 w-5" />
        {pending ? 'Generating...' : 'Generate Content'}
      </Button>
    </div>
  );
}
