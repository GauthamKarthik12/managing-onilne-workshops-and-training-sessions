import Image from 'next/image';
import { workshops } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader
        title="Workshops"
        description="Browse and register for upcoming workshops."
        action={
          <Sheet>
            <SheetTrigger asChild>
              <Button>
                <PlusCircle className="mr-2" />
                Schedule Workshop
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Schedule a New Workshop</SheetTitle>
                <SheetDescription>
                  Fill out the details to add a new workshop to the catalog.
                </SheetDescription>
              </SheetHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="title">Workshop Title</Label>
                  <Input id="title" placeholder="e.g., Introduction to Next.js" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe the workshop content and goals." />
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="instructor">Instructor</Label>
                      <Input id="instructor" placeholder="Jane Doe" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="category">Category</Label>
                      <Input id="category" placeholder="e.g., Frontend" />
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="date">Date</Label>
                      <Input id="date" type="date" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="duration">Duration</Label>
                      <Input id="duration" placeholder="e.g., 3 hours" />
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="materials">Training Materials</Label>
                    <Input id="materials" type="file" />
                </div>
                <Button type="submit" className="bg-accent hover:bg-accent/90">Save Workshop</Button>
              </div>
            </SheetContent>
          </Sheet>
        }
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workshops.map((workshop) => (
          <Card key={workshop.id} className="flex flex-col">
            <CardHeader className="p-0">
              <div className="relative h-48 w-full">
                <Image
                  src={workshop.imageUrl}
                  alt={workshop.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                  data-ai-hint={workshop.imageHint}
                />
              </div>
              <div className="p-6">
                <Badge variant="secondary" className="mb-2">{workshop.category}</Badge>
                <CardTitle className="font-headline">{workshop.title}</CardTitle>
                <CardDescription className="mt-2 line-clamp-2">{workshop.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
               <div className="text-sm text-muted-foreground space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(workshop.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{workshop.duration}</span>
                  </div>
                </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Register</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
