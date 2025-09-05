import type { GenerationResult } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookText, ListTree, Tags, Link as LinkIcon, HelpCircle, Code, Copy } from 'lucide-react';
import { Button } from '../ui/button';

interface ResultsDisplayProps {
  data: GenerationResult;
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  // Maybe show a toast notification here
};


export function ResultsDisplay({ data }: ResultsDisplayProps) {
  const keywords = data.seoKeywords.split(',').map(k => k.trim());
  
  const faqs = data.faqs
    ? data.faqs.split(/\n(?=\d+\.\s*)/).map(faq => {
        const parts = faq.split(/Answer:|ANSWER:/i);
        const question = parts[0]?.replace(/^\d+\.\s*/, '').trim();
        const answer = parts[1]?.trim();
        return { question, answer };
      }).filter(f => f.question && f.answer)
    : [];

  return (
    <div className="space-y-8">
      <Card className="shadow-lg bg-secondary/50 border-border">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-2xl">
            <div className="flex items-center gap-2">
              <BookText className="text-primary" />
              <span>Title & Meta Description</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="text-xl font-semibold text-foreground">{data.title}</h3>
          <p className="mt-2 text-muted-foreground">{data.metaDescription}</p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="bg-secondary/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tags className="text-primary" />
              <span>SEO Keywords</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {keywords.map((keyword, index) => (
              <Badge key={index} variant="secondary" className="bg-background/50 text-foreground text-sm">{keyword}</Badge>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-secondary/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LinkIcon className="text-primary" />
              <span>Linking & Schema</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold">Internal Linking Suggestions:</h4>
              <p className="text-muted-foreground whitespace-pre-wrap text-sm">{data.internalLinkingSuggestions}</p>
            </div>
            <div>
              <h4 className="font-semibold">Recommended Schema:</h4>
              <Badge variant="outline" className="mt-1 flex items-center gap-2 w-fit">
                <Code className="h-4 w-4" />
                {data.recommendedSchemaType}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-secondary/50 border-border">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <ListTree className="text-primary" />
                <span>Content Outline</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => copyToClipboard(data.outline)}>
                <Copy className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-72 w-full rounded-md border p-4 bg-background/50">
            <pre className="text-sm whitespace-pre-wrap font-sans">{data.outline}</pre>
          </ScrollArea>
        </CardContent>
      </Card>
      
      <Card className="bg-secondary/50 border-border">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <BookText className="text-primary" />
                <span>Full Article</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => copyToClipboard(data.fullArticle)}>
                <Copy className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px] w-full rounded-md border p-4 bg-background/50">
             <div className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{data.fullArticle}</div>
          </ScrollArea>
        </CardContent>
      </Card>
      
      {faqs.length > 0 && (
        <Card className="bg-secondary/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="text-primary" />
              <span>Frequently Asked Questions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent className="whitespace-pre-wrap">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
