import type { DeviceFrame as DeviceFrameType } from '../types';
import styles from './DeviceFrame.module.css';

interface DeviceFrameProps {
  device: DeviceFrameType;
  imageUrl: string | null;
  className?: string;
}

export function DeviceFrame({ device, imageUrl, className }: DeviceFrameProps) {
  const aspect = `${device.width} / ${device.height}`;
  const screenInset = `${device.screenY}px ${device.screenX}px`;
  const radiusScale = device.borderRadius;

  return (
    <div
      className={`${styles.frame} ${className || ''}`}
      style={{
        '--device-aspect': aspect,
        '--device-radius': `${radiusScale}px`,
        '--screen-inset': screenInset,
      } as React.CSSProperties}
    >
      {/* Notch/Camera */}
      {device.notchType === 'dynamic-island' && <div className={styles.dynamicIsland} />}
      {device.notchType === 'punch-hole' && <div className={styles.punchHole} />}

      {/* Side buttons */}
      <div className={styles.sideButtons} />
      <div className={styles.volumeUp} />
      <div className={styles.volumeDown} />

      {/* Screen */}
      <div className={styles.screen}>
        {imageUrl ? (
          <img src={imageUrl} alt="App screenshot" draggable={false} />
        ) : (
          <div className={styles.placeholder}>No screenshot</div>
        )}
      </div>

      {/* Home indicator */}
      <div className={styles.homeIndicator} />
    </div>
  );
}
