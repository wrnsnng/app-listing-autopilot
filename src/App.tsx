import { useState, useMemo, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StepIndicator } from './components/StepIndicator';
import { ScreenshotUploader } from './components/ScreenshotUploader';
import { CopyGenerator } from './components/CopyGenerator';
import { ScreenshotEditor } from './components/ScreenshotEditor';
import { AppStorePreview } from './components/AppStorePreview';
import { DEVICE_FRAMES } from './utils/devices';
import { BACKGROUND_PRESETS } from './utils/backgrounds';
import type { ScreenshotSlide, AppListing } from './types';
import './styles/global.css';

const STEPS = [
  { id: 1, label: 'Upload' },
  { id: 2, label: 'Copy' },
  { id: 3, label: 'Design' },
  { id: 4, label: 'Preview' },
];

function createInitialSlides(images: string[], listing: AppListing | null): ScreenshotSlide[] {
  return images.slice(0, 6).map((img, i) => ({
    id: `slide-${i}`,
    imageUrl: img,
    headline: listing?.featureBullets[i % (listing?.featureBullets.length || 1)] || 'Your Feature Here',
    subheadline: listing?.subtitle || 'A brief description',
    device: DEVICE_FRAMES[0],
    background: BACKGROUND_PRESETS[i % BACKGROUND_PRESETS.length],
    textColor: '#ffffff',
    textPosition: 'top' as const,
  }));
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [currentStep, setCurrentStep] = useState(1);
  const [images, setImages] = useState<string[]>([]);
  const [listing, setListing] = useState<AppListing | null>(null);
  const [slides, setSlides] = useState<ScreenshotSlide[]>([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const completedSteps = useMemo(() => {
    const set = new Set<number>();
    if (images.length > 0) set.add(1);
    if (listing) set.add(2);
    if (slides.length > 0) set.add(3);
    return set;
  }, [images, listing, slides]);

  const goToStep = useCallback(
    (step: number) => {
      // When entering step 3 and no slides yet, create initial slides
      if (step === 3 && slides.length === 0 && images.length > 0) {
        setSlides(createInitialSlides(images, listing));
        setActiveSlideIndex(0);
      }
      setCurrentStep(step);
    },
    [slides, images, listing]
  );

  return (
    <>
      <Header theme={theme} onToggleTheme={toggle} />
      <StepIndicator
        steps={STEPS}
        currentStep={currentStep}
        onStepClick={goToStep}
        completedSteps={completedSteps}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {currentStep === 1 && (
          <ScreenshotUploader
            images={images}
            onImagesChange={setImages}
            onContinue={() => goToStep(2)}
          />
        )}

        {currentStep === 2 && (
          <CopyGenerator
            listing={listing}
            onListingChange={setListing}
            onContinue={() => goToStep(3)}
            onBack={() => goToStep(1)}
          />
        )}

        {currentStep === 3 && (
          <ScreenshotEditor
            slides={slides}
            onSlidesChange={setSlides}
            activeSlideIndex={activeSlideIndex}
            onActiveSlideChange={setActiveSlideIndex}
            images={images}
            listing={listing}
            onContinue={() => goToStep(4)}
            onBack={() => goToStep(2)}
          />
        )}

        {currentStep === 4 && (
          <AppStorePreview slides={slides} listing={listing} onBack={() => goToStep(3)} />
        )}
      </div>

      <Footer />
    </>
  );
}
