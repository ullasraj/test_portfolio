'use client';

import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function Contact() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Here you would typically handle form submission, e.g., send to an API endpoint.
    toast({
      title: 'Message Sent!',
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    (event.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="w-full py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-10">
        <div className="mx-auto max-w-xl space-y-8">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Get in Touch
            </h2>
            <p className="text-foreground/70 md:text-xl/relaxed">
              Have a project in mind or just want to say hi? Send me a message.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold">Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required className="bg-foreground/5 border-foreground/10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold">Email</Label>
                <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required className="bg-foreground/5 border-foreground/10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="font-semibold">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Your message..."
                required
                rows={5}
                className="bg-foreground/5 border-foreground/10"
              />
            </div>
            <div className="text-center pt-2">
              <Button type="submit" size="lg" className="font-bold tracking-[0.015em] w-full sm:w-auto">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
