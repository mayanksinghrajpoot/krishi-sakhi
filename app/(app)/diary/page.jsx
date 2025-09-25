
'use client';
import { useState, useEffect, useRef } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { diaryEntries as initialDiaryEntries } from '@/lib/data';
import { PlusCircle, Loader2 } from 'lucide-react';
import { createDiaryEntryAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="shadow-md shadow-primary/20">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Save Entry
    </Button>
  );
}

export default function DiaryPage() {
  const [open, setOpen] = useState(false);
  const [diaryEntries, setDiaryEntries] = useState(initialDiaryEntries);
  const [state, formAction, isPending] = useActionState(createDiaryEntryAction, { errors: {} });
  const { toast } = useToast();
  const formRef = useRef(null);

  useEffect(() => {
    if (isPending) return;
    
    if (state.success && state.data) {
      const newEntry = {
        id: new Date().toISOString(),
        date: new Date().toLocaleDateString('en-CA'),
        ...state.data,
        tags: state.data.tags ? state.data.tags.split(',').map(tag => tag.trim()) : [],
        author: { name: 'Sunita Sharma' },
      };
      setDiaryEntries((prevEntries) => [newEntry, ...prevEntries]);
      setOpen(false);
      toast({
        title: "Success",
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.errors) {
      // You can optionally handle displaying validation errors here
    }
  }, [state, isPending, toast]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Farmer's Diary</h1>
            <p className="text-muted-foreground">A detailed log of all your farming activities.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="shadow-md shadow-primary/20">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Diary Entry</DialogTitle>
              <DialogDescription>
                Record a new activity, observation, or detail about your farm.
              </DialogDescription>
            </DialogHeader>
            <form ref={formRef} action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" placeholder="e.g., Pest Scouting in Cotton Field" />
                {state.errors?.title && <p className="text-sm text-destructive">{state.errors.title[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea id="content" name="content" placeholder="Describe the activity in detail..." />
                 {state.errors?.content && <p className="text-sm text-destructive">{state.errors.content[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input id="tags" name="tags" placeholder="e.g., Irrigation, Wheat, Pest Control" />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <SubmitButton />
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead>Title & Activity</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead className="text-right">Author</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {diaryEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.date}</TableCell>
                  <TableCell>
                    <div className="font-medium">{entry.title}</div>
                    <div className="text-sm text-muted-foreground hidden md:inline-block">
                      {entry.content.substring(0, 80)}...
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {entry.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{entry.author.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
