import { useState } from 'react';
import { X, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FloatingPromo() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up">
      <div className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl shadow-2xl p-6 max-w-xs">
        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-primary-foreground/20 transition-colors"
          aria-label="Close promotion"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 bg-primary-foreground/20 rounded-full mb-4">
          <Gift className="w-6 h-6" />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-medium uppercase tracking-wide opacity-90">
              Limited Offer
            </span>
          </div>
          <h3 className="text-xl font-bold">
            Get 20% Off
          </h3>
          <p className="text-sm opacity-90">
            Book your first stay and save big! Use code: <span className="font-bold">FIRST20</span>
          </p>
        </div>

        {/* CTA Button */}
        <Button
          variant="secondary"
          className="w-full mt-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
        >
          Claim Offer
        </Button>
      </div>
    </div>
  );
}
