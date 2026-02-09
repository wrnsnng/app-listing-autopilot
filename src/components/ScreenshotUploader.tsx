import { useState, useRef, useCallback } from 'react';
import { Upload, X, ArrowRight } from 'lucide-react';
import styles from './ScreenshotUploader.module.css';

interface ScreenshotUploaderProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  onContinue: () => void;
}

export function ScreenshotUploader({ images, onImagesChange, onContinue }: ScreenshotUploaderProps) {
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = e => {
            newImages.push(e.target?.result as string);
            if (newImages.length === files.length) {
              onImagesChange([...images, ...newImages.filter(Boolean)]);
            }
          };
          reader.readAsDataURL(file);
        }
      });
    },
    [images, onImagesChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const removeImage = (index: number) => {
    onImagesChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Upload Screenshots</h2>
      <p className={styles.subtitle}>
        Drag & drop your app screenshots, or click to browse. PNG and JPG accepted.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg"
        multiple
        hidden
        onChange={e => handleFiles(e.target.files)}
      />

      <div
        className={`${styles.dropzone} ${dragging ? styles.dropzoneDragging : ''}`}
        onDragOver={e => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload size={40} className={styles.dropzoneIcon} />
        <p className={styles.dropzoneTitle}>
          {dragging ? 'Drop your screenshots here' : 'Click or drag screenshots here'}
        </p>
        <p className={styles.dropzoneHint}>Up to 10 screenshots · PNG or JPG</p>
      </div>

      {images.length > 0 && (
        <div className={styles.thumbnails}>
          {images.map((img, i) => (
            <div key={i} className={styles.thumbnail}>
              <img src={img} alt={`Screenshot ${i + 1}`} />
              <button className={styles.removeBtn} onClick={() => removeImage(i)}>
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className={styles.continueBar}>
        <button className={styles.primaryBtn} onClick={onContinue} disabled={images.length === 0}>
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
