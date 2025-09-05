'use client';

import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateContentAction, type FormState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { AppHeader } from '@/components/app/app-header';
import { KeywordForm } from '@/components/app/keyword-form';
import { ResultsDisplay } from '@/components/app/results-display';
import { LoadingSkeletons } from '@/components/app/loading-skeletons';

const initialState: FormState = {
  data: null,
  error: null,
  timestamp: Date.now(),
};

export default function Home() {
  const [state, formAction] = useActionState(generateContentAction, initialState);
  
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <AppHeader />
      <form action={formAction} className="mt-8 max-w-2xl mx-auto">
        <KeywordForm />
        <FormStatus state={state} />
      </form>
    </main>
  );
}

function FormStatus({ state }: { state: FormState }) {
  const { pending } = useFormStatus();
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
  }, [state.error, state.timestamp, toast]);

  return (
    <div className="mt-12">
      {pending && <LoadingSkeletons />}
      {!pending && state.data && <ResultsDisplay data={state.data} />}
    </div>
  );
}
