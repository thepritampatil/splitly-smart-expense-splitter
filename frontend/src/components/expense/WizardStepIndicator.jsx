import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function WizardStepIndicator({ steps, currentStep }) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between gap-1">
        {steps.map((step, index) => {
          const done = index < currentStep;
          const active = index === currentStep;
          return (
            <div key={step.id} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                {index > 0 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${done || active ? 'bg-brand-400' : 'bg-line'}`}
                  />
                )}
                <div
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all
                    ${done ? 'bg-brand-500 text-white' : ''}
                    ${active ? 'bg-brand-500 text-white ring-4 ring-brand-100' : ''}
                    ${!done && !active ? 'border border-line bg-canvas text-ink-muted' : ''}`}
                >
                  {done ? <Check size={14} /> : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${done ? 'bg-brand-400' : 'bg-line'}`}
                  />
                )}
              </div>
              <span
                className={`mt-1.5 hidden text-center text-[10px] font-medium sm:block
                  ${active ? 'text-brand-600' : done ? 'text-ink-secondary' : 'text-ink-muted'}`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-center text-sm font-medium text-ink sm:hidden">
        Step {currentStep + 1}: {steps[currentStep]?.label}
      </p>
    </div>
  );
}
