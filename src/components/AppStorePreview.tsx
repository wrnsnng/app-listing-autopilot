import { useRef } from 'react';
import { ArrowLeft, PackageOpen } from 'lucide-react';
import { DeviceFrame } from './DeviceFrame';
import { exportAllSlidesAsZip, exportSlideAsPng } from '../utils/exportUtils';
import type { ScreenshotSlide, AppListing } from '../types';
import styles from './AppStorePreview.module.css';

interface AppStorePreviewProps {
  slides: ScreenshotSlide[];
  listing: AppListing | null;
  onBack: () => void;
}

export function AppStorePreview({ slides, listing, onBack }: AppStorePreviewProps) {
  const slideRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  const appInitial = listing?.appName?.[0]?.toUpperCase() || 'A';

  const handleExportAll = async () => {
    // We need to export the full-size slides, not the preview cards
    // For preview, just grab what we can
    const elements: HTMLElement[] = [];
    for (let i = 0; i < slides.length; i++) {
      const el = slideRefs.current.get(i);
      if (el) elements.push(el);
    }
    if (elements.length > 0) {
      await exportAllSlidesAsZip(elements, listing?.appName || 'app');
    }
  };

  const handleExportSingle = async (index: number) => {
    const el = slideRefs.current.get(index);
    if (el) {
      await exportSlideAsPng(el, `screenshot_${index + 1}.png`);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>App Store Preview</h2>
      <p className={styles.subtitle}>Here's how your listing will look. Click any screenshot to export it.</p>

      <div className={styles.storeMock}>
        {/* Header */}
        <div className={styles.storeHeader}>
          <div className={styles.appIcon}>{appInitial}</div>
          <div className={styles.appMeta}>
            <div className={styles.appTitle}>{listing?.title || 'Your App'}</div>
            <div className={styles.appSubtitle}>{listing?.subtitle || 'The best app ever'}</div>
            <div className={styles.appDeveloper}>Your Company</div>
          </div>
          <button className={styles.getBtn}>GET</button>
        </div>

        {/* Screenshot Carousel */}
        <div className={styles.screenshotCarousel}>
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              ref={el => {
                if (el) slideRefs.current.set(i, el);
              }}
              className={`${styles.screenshotCard} ${
                slide.textPosition === 'bottom' ? styles.screenshotCardBottom : ''
              }`}
              style={slide.background.style}
              onClick={() => handleExportSingle(i)}
              title="Click to export"
            >
              <div className={styles.cardText} style={{ color: slide.textColor }}>
                <div className={styles.cardHeadline}>{slide.headline}</div>
                <div className={styles.cardSubheadline}>{slide.subheadline}</div>
              </div>
              <div className={styles.cardDevice}>
                <DeviceFrame device={slide.device} imageUrl={slide.imageUrl} />
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        {listing && (
          <>
            <div className={styles.storeDescription}>
              <div className={styles.descTitle}>Description</div>
              <div className={styles.descText}>{listing.description}</div>
            </div>

            <div className={styles.storeKeywords}>
              <div className={styles.descTitle}>Keywords</div>
              <div className={styles.keywordChips}>
                {listing.keywords.split(',').map((kw, i) => (
                  <span key={i} className={styles.chip}>
                    {kw.trim()}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className={styles.actions}>
        <button className={styles.secondaryBtn} onClick={onBack}>
          <ArrowLeft size={16} />
          Back to Editor
        </button>
        <div className={styles.exportGroup}>
          <button className={styles.primaryBtn} onClick={handleExportAll}>
            <PackageOpen size={16} />
            Export All as ZIP
          </button>
        </div>
      </div>
    </div>
  );
}
