import { ChevronRight, Check } from 'lucide-react';
import styles from './StepIndicator.module.css';

interface Step {
  id: number;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (step: number) => void;
  completedSteps: Set<number>;
}

export function StepIndicator({ steps, currentStep, onStepClick, completedSteps }: StepIndicatorProps) {
  return (
    <div className={styles.container}>
      {steps.map((step, i) => (
        <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            className={`${styles.step} ${currentStep === step.id ? styles.active : ''} ${
              completedSteps.has(step.id) ? styles.completed : ''
            }`}
            onClick={() => onStepClick(step.id)}
          >
            <span className={styles.number}>
              {completedSteps.has(step.id) ? <Check size={12} /> : step.id}
            </span>
            {step.label}
          </button>
          {i < steps.length - 1 && <ChevronRight size={14} className={styles.chevron} />}
        </div>
      ))}
    </div>
  );
}
