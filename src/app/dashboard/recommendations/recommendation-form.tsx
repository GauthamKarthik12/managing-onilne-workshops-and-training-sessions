'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getWorkshopRecommendations, type RecommendationState } from '@/lib/actions';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Terminal } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto bg-accent hover:bg-accent/90">
      {pending ? 'Generating...' : 'Get Recommendations'}
      <Sparkles className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function RecommendationForm() {
  const initialState: RecommendationState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(getWorkshopRecommendations, initialState);

  return (
    <div className="grid gap-8">
      <Card>
        <CardContent className="pt-6">
          <form action={dispatch} className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="learningHistory" className="text-base font-semibold">Your Learning History</Label>
              <Textarea
                id="learningHistory"
                name="learningHistory"
                placeholder="Describe courses you've taken, skills you've acquired, or projects you've worked on. e.g., 'Completed a course on basic Python, built a small web scraper.'"
                rows={5}
                required
              />
              {state.errors?.learningHistory && (
                <p className="text-sm text-destructive">{state.errors.learningHistory[0]}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="interests" className="text-base font-semibold">Your Interests</Label>
              <Textarea
                id="interests"
                name="interests"
                placeholder="What topics are you curious about? What are your career goals? e.g., 'Interested in machine learning and data visualization, want to become a data analyst.'"
                rows={5}
                required
              />
              {state.errors?.interests && (
                <p className="text-sm text-destructive">{state.errors.interests[0]}</p>
              )}
            </div>
            
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.message && (
        <Alert variant={state.errors || state.recommendations?.length === 0 ? 'destructive' : 'default'} className="bg-card">
          <Terminal className="h-4 w-4" />
          <AlertTitle>
            {state.errors ? 'Error' : 'AI Response'}
          </AlertTitle>
          <AlertDescription>
            {state.message}
          </AlertDescription>
        </Alert>
      )}

      {state.recommendations && state.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recommended For You</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {state.recommendations.map((rec, index) => (
                <li key={index} className="p-3 bg-secondary rounded-md text-secondary-foreground font-medium">
                  {rec}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
