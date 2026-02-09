import { useRef, useCallback } from 'react';
import { Plus, Download, PackageOpen, ArrowRight, ArrowLeft, Trash2, Image } from 'lucide-react';
import { DeviceFrame } from './DeviceFrame';
import { DEVICE_FRAMES } from '../utils/devices';
import { BACKGROUND_PRESETS } from '../utils/backgrounds';
import { exportSlideAsPng, exportAllSlidesAsZip } from '../utils/exportUtils';
import type { ScreenshotSlide, AppListing } from '../types';
import styles from './ScreenshotEditor.module.css';

interface ScreenshotEditorProps {
  slides: ScreenshotSlide[];
  onSlidesChange: (slides: ScreenshotSlide[]) => void;
  activeSlideIndex: number;
  onActiveSlideChange: (index: number) => void;
  images: string[];
  listing: AppListing | null;
  onContinue: () => void;
  onBack: () => void;
}

export function ScreenshotEditor({
  slides,
  onSlidesChange,
  activeSlideIndex,
  onActiveSlideChange,
  images,
  listing,
  onContinue,
  onBack,
}: ScreenshotEditorProps) {
  const slideRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const activeSlide = slides[activeSlideIndex];

  const updateSlide = useCallback(
    (index: number, updates: Partial<ScreenshotSlide>) => {
      const newSlides = [...slides];
      newSlides[index] = { ...newSlides[index], ...updates };
      onSlidesChange(newSlides);
    },
    [slides, onSlidesChange]
  );

  const addSlide = () => {
    const nextImage = images[slides.length % images.length] || null;
    const bullet = listing?.featureBullets[slides.length % (listing?.featureBullets.length || 1)] || '';
    const newSlide: ScreenshotSlide = {
      id: `slide-${Date.now()}`,
      imageUrl: nextImage,
      headline: bullet || 'Your Feature Here',
      subheadline: 'A brief description',
      device: DEVICE_FRAMES[0],
      background: BACKGROUND_PRESETS[slides.length % BACKGROUND_PRESETS.length],
      textColor: '#ffffff',
      textPosition: 'top',
    };
    onSlidesChange([...slides, newSlide]);
    onActiveSlideChange(slides.length);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter((_, i) => i !== index);
    onSlidesChange(newSlides);
    if (activeSlideIndex >= newSlides.length) {
      onActiveSlideChange(newSlides.length - 1);
    }
  };

  const handleExportSingle = async () => {
    const el = slideRefs.current.get(activeSlideIndex);
    if (el) {
      await exportSlideAsPng(el, `screenshot_${activeSlideIndex + 1}.png`);
    }
  };

  const handleExportAll = async () => {
    const elements: HTMLElement[] = [];
    for (let i = 0; i < slides.length; i++) {
      const el = slideRefs.current.get(i);
      if (el) elements.push(el);
    }
    if (elements.length > 0) {
      await exportAllSlidesAsZip(elements, listing?.appName || 'app');
    }
  };

  if (!activeSlide) return null;

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        {/* Slides list */}
        <div className={styles.sidebarSection}>
          <div className={styles.sidebarTitle}>Slides</div>
          <div className={styles.slideList}>
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                className={`${styles.slideItem} ${i === activeSlideIndex ? styles.slideItemActive : ''}`}
                onClick={() => onActiveSlideChange(i)}
              >
                <div className={styles.slideThumb}>
                  {slide.imageUrl ? (
                    <img src={slide.imageUrl} alt="" />
                  ) : (
                    <Image size={12} style={{ margin: 'auto', display: 'block', marginTop: 18 }} />
                  )}
                </div>
                Slide {i + 1}
              </button>
            ))}
          </div>
          <button className={styles.addSlide} onClick={addSlide}>
            <Plus size={14} />
            Add Slide
          </button>
        </div>

        {/* Device */}
        <div className={styles.sidebarSection}>
          <div className={styles.sidebarTitle}>Device</div>
          <div className={styles.deviceGrid}>
            {DEVICE_FRAMES.map(d => (
              <button
                key={d.id}
                className={`${styles.deviceOption} ${
                  activeSlide.device.id === d.id ? styles.deviceOptionActive : ''
                }`}
                onClick={() => updateSlide(activeSlideIndex, { device: d })}
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>

        {/* Background */}
        <div className={styles.sidebarSection}>
          <div className={styles.sidebarTitle}>Background</div>
          <div className={styles.bgGrid}>
            {BACKGROUND_PRESETS.map(bg => (
              <button
                key={bg.id}
                className={`${styles.bgOption} ${
                  activeSlide.background.id === bg.id ? styles.bgOptionActive : ''
                }`}
                style={bg.style}
                onClick={() => updateSlide(activeSlideIndex, { background: bg })}
                title={bg.name}
              />
            ))}
          </div>
        </div>

        {/* Text */}
        <div className={styles.sidebarSection}>
          <div className={styles.sidebarTitle}>Text</div>
          <div className={styles.textField}>
            <label className={styles.fieldLabel}>Headline</label>
            <input
              className={styles.textInput}
              value={activeSlide.headline}
              onChange={e => updateSlide(activeSlideIndex, { headline: e.target.value })}
              placeholder="Feature headline"
            />
          </div>
          <div className={styles.textField}>
            <label className={styles.fieldLabel}>Subheadline</label>
            <input
              className={styles.textInput}
              value={activeSlide.subheadline}
              onChange={e => updateSlide(activeSlideIndex, { subheadline: e.target.value })}
              placeholder="Supporting text"
            />
          </div>
          <div className={styles.textField}>
            <label className={styles.fieldLabel}>Text Color</label>
            <div className={styles.colorRow}>
              <div className={styles.colorSwatch}>
                <input
                  type="color"
                  value={activeSlide.textColor}
                  onChange={e => updateSlide(activeSlideIndex, { textColor: e.target.value })}
                />
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                {activeSlide.textColor}
              </span>
            </div>
          </div>
          <div className={styles.textField}>
            <label className={styles.fieldLabel}>Position</label>
            <div className={styles.positionToggle}>
              <button
                className={`${styles.positionBtn} ${
                  activeSlide.textPosition === 'top' ? styles.positionBtnActive : ''
                }`}
                onClick={() => updateSlide(activeSlideIndex, { textPosition: 'top' })}
              >
                Top
              </button>
              <button
                className={`${styles.positionBtn} ${
                  activeSlide.textPosition === 'bottom' ? styles.positionBtnActive : ''
                }`}
                onClick={() => updateSlide(activeSlideIndex, { textPosition: 'bottom' })}
              >
                Bottom
              </button>
            </div>
          </div>
        </div>

        {/* Screenshot picker */}
        <div className={styles.sidebarSection}>
          <div className={styles.sidebarTitle}>Screenshot</div>
          <div className={styles.bgGrid}>
            {images.map((img, i) => (
              <button
                key={i}
                className={`${styles.bgOption} ${
                  activeSlide.imageUrl === img ? styles.bgOptionActive : ''
                }`}
                style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                onClick={() => updateSlide(activeSlideIndex, { imageUrl: img })}
              />
            ))}
          </div>
          {slides.length > 1 && (
            <button className={styles.deleteBtn} onClick={() => removeSlide(activeSlideIndex)}>
              <Trash2 size={13} />
              Remove Slide
            </button>
          )}
        </div>
      </div>

      {/* Canvas + Preview */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className={styles.canvasArea}>
          {/* Render all slides (visible one is shown, hidden ones needed for export) */}
          <div className={styles.canvasWrapper}>
            {slides.map((slide, i) => (
              <div
                key={slide.id}
                ref={el => {
                  if (el) slideRefs.current.set(i, el);
                }}
                className={`${styles.slideCanvas} ${
                  slide.textPosition === 'bottom' ? styles.slideCanvasBottom : ''
                }`}
                style={{
                  ...slide.background.style,
                  display: i === activeSlideIndex ? 'flex' : 'none',
                }}
              >
                <div className={styles.textOverlay} style={{ color: slide.textColor }}>
                  <div className={styles.headline}>{slide.headline}</div>
                  <div className={styles.subheadline}>{slide.subheadline}</div>
                </div>
                <div className={styles.deviceContainer}>
                  <DeviceFrame device={slide.device} imageUrl={slide.imageUrl} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <button className={styles.toolbarBtn} onClick={onBack}>
            <ArrowLeft size={14} />
            Back
          </button>
          <button className={styles.toolbarBtn} onClick={handleExportSingle}>
            <Download size={14} />
            Export Slide
          </button>
          <button className={styles.toolbarBtnPrimary} onClick={handleExportAll}>
            <PackageOpen size={14} />
            Export All as ZIP
          </button>
          <button className={styles.toolbarBtn} onClick={onContinue}>
            Preview
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
