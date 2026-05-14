import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2 items-center">
        {/* Left section */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">
            Simple notes.
            <br />
            Right in your browser.
          </h1>

          <p className="text-muted-foreground text-lg">
            Create, edit, and manage your notes securely. No clutter. No
            distractions.
          </p>

          <div className="flex gap-3">
            <Button asChild>
              <Link href="/register">Get started</Link>
            </Button>

            <Button variant="outline" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>

        {/* Right section */}
      <Card className="relative overflow-hidden">
  <CardContent className="p-6 space-y-4">
    
    {/* Fake header */}
    <div className="flex items-center justify-between border-b pb-3">
      <div className="h-3 w-24 rounded bg-muted" />
      <div className="h-8 w-8 rounded-full bg-muted" />
    </div>

    {/* Fake note list */}
    <div className="space-y-3">
      <div className="h-4 w-3/4 rounded bg-muted" />
      <div className="h-4 w-2/3 rounded bg-muted" />
      <div className="h-4 w-1/2 rounded bg-muted" />
    </div>

    {/* Fake content area */}
    <div className="mt-6 h-24 rounded-md border bg-background p-3">
      <div className="h-3 w-full rounded bg-muted mb-2" />
      <div className="h-3 w-5/6 rounded bg-muted mb-2" />
      <div className="h-3 w-2/3 rounded bg-muted" />
    </div>

  </CardContent>
</Card>

      </div>
    </main>
  );
}
