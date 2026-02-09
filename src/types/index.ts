export interface DeviceFrame {
  id: string;
  name: string;
  width: number;
  height: number;
  screenX: number;
  screenY: number;
  screenWidth: number;
  screenHeight: number;
  borderRadius: number;
  notchType: 'dynamic-island' | 'punch-hole' | 'none';
  platform: 'ios' | 'android';
}

export interface BackgroundPreset {
  id: string;
  name: string;
  style: React.CSSProperties;
}

export interface ScreenshotSlide {
  id: string;
  imageUrl: string | null;
  headline: string;
  subheadline: string;
  device: DeviceFrame;
  background: BackgroundPreset;
  textColor: string;
  textPosition: 'top' | 'bottom';
}

export interface AppListing {
  appName: string;
  title: string;
  subtitle: string;
  keywords: string;
  description: string;
  featureBullets: string[];
}

export interface AppDescription {
  text: string;
  category: string;
}
