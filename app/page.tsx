'use client';

import { AlertTriangle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MaintenancePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground px-4 md:px-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-center mb-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
              <Clock className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-pretty mb-4">
              Domain Is Flagged for Violating Developer Terms
            </h1>
            <p className="text-lg text-muted-foreground text-balance mb-8">
              The&apos; Domain Owner was reported for violating  defaults. If you are the owner contact us on the email below    </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Status Box */}
          <div className="bg-card border border-border rounded-lg p-8">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-semibold mb-2">What&apos;s happening?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our&apos; team is working around to validate the information if the report aligns with the info then domain will be put on resale.
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Expected Updates
            </h3>
            <div className="space-y-3">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-accent"></div>
                  <div className="w-0.5 h-12 bg-border my-2"></div>
                </div>
                <div>
                  <p className="font-medium text-foreground">In Progress</p>
                  <p className="text-sm text-muted-foreground">Service Disruption</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-muted"></div>
                  <div className="w-0.5 h-12 bg-border my-2"></div>
                </div>
                <div>
                  <p className="font-medium text-foreground">Validation Phase</p>
                  <p className="text-sm text-muted-foreground">Quality assurance and verification</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-muted"></div>
                </div>
                <div>
                  <p className="font-medium text-foreground"></p>
                  <p className="text-sm text-muted-foreground"></p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-xl font-semibold mb-4">Need assistance?</h2>
            <p className="text-muted-foreground mb-6">
              For urgent matters or if you need additional information, please reach out to our support team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              >
                <a href="mailto:dabav28192@ameady.com">Contact Support</a>
              </Button>
              <Button
                variant="outline"
                className="border-border hover:bg-card"
              >
                <a href="https://frenaphok.co.ke" className="w-full">
                  Check Status Page
                </a>
              </Button>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground">
            <p> We appreciate Transparency.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
