import { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw } from 'lucide-react';
import { generateListing, CATEGORIES } from '../utils/copyGenerator';
import type { AppListing } from '../types';
import styles from './CopyGenerator.module.css';

interface CopyGeneratorProps {
  listing: AppListing | null;
  onListingChange: (listing: AppListing) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function CopyGenerator({ listing, onListingChange, onContinue, onBack }: CopyGeneratorProps) {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('general');

  const handleGenerate = () => {
    if (!description.trim()) return;
    const result = generateListing({ text: description, category });
    onListingChange(result);
  };

  const updateField = (field: keyof AppListing, value: string | string[]) => {
    if (!listing) return;
    onListingChange({ ...listing, [field]: value });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Generate Marketing Copy</h2>
      <p className={styles.subtitle}>
        Describe your app in a sentence or two and we'll generate optimized listing copy.
      </p>

      <div className={styles.form}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>App Category</label>
          <select
            className={styles.select}
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Describe Your App</label>
          <textarea
            className={styles.textarea}
            placeholder="e.g. A photo organizer that uses AI to automatically sort and tag your pictures by people, places, and events..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <button className={styles.generateBtn} onClick={handleGenerate} disabled={!description.trim()}>
          {listing ? <RefreshCw size={16} /> : <Sparkles size={16} />}
          {listing ? 'Regenerate Copy' : 'Generate Copy'}
        </button>
      </div>

      {listing && (
        <>
          <div className={styles.divider} />
          <div className={styles.resultSection}>
            <h3 className={styles.resultTitle}>
              <Sparkles size={16} />
              Generated Listing
            </h3>

            <div className={styles.resultGrid}>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>
                  Title
                  <span className={`${styles.charCount} ${listing.title.length > 30 ? styles.charCountOver : ''}`}>
                    {listing.title.length}/30
                  </span>
                </label>
                <input
                  className={styles.input}
                  value={listing.title}
                  onChange={e => updateField('title', e.target.value)}
                  maxLength={30}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>
                  Subtitle
                  <span className={`${styles.charCount} ${listing.subtitle.length > 30 ? styles.charCountOver : ''}`}>
                    {listing.subtitle.length}/30
                  </span>
                </label>
                <input
                  className={styles.input}
                  value={listing.subtitle}
                  onChange={e => updateField('subtitle', e.target.value)}
                  maxLength={30}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>
                  Keywords
                  <span className={`${styles.charCount} ${listing.keywords.length > 100 ? styles.charCountOver : ''}`}>
                    {listing.keywords.length}/100
                  </span>
                </label>
                <input
                  className={styles.input}
                  value={listing.keywords}
                  onChange={e => updateField('keywords', e.target.value)}
                  maxLength={100}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>
                  Description
                  <span className={`${styles.charCount} ${listing.description.length > 4000 ? styles.charCountOver : ''}`}>
                    {listing.description.length}/4000
                  </span>
                </label>
                <textarea
                  className={styles.readonlyTextarea}
                  value={listing.description}
                  onChange={e => updateField('description', e.target.value)}
                  maxLength={4000}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>Feature Bullets (for screenshots)</label>
                <ul className={styles.bullets}>
                  {listing.featureBullets.map((bullet, i) => (
                    <li key={i} className={styles.bullet}>
                      <span className={styles.bulletDot} />
                      <input
                        style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 14, color: 'var(--text-primary)' }}
                        value={bullet}
                        onChange={e => {
                          const newBullets = [...listing.featureBullets];
                          newBullets[i] = e.target.value;
                          updateField('featureBullets', newBullets);
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </>
      )}

      <div className={styles.actions}>
        <button className={styles.secondaryBtn} onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
        <button className={styles.primaryBtn} onClick={onContinue}>
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
