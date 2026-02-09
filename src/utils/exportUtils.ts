import { toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export async function exportSlideAsPng(element: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await toPng(element, {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: 'transparent',
  });
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function exportAllSlidesAsZip(
  elements: HTMLElement[],
  baseName: string
): Promise<void> {
  const zip = new JSZip();

  for (let i = 0; i < elements.length; i++) {
    const dataUrl = await toPng(elements[i], {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: 'transparent',
    });
    const data = dataUrl.split(',')[1];
    zip.file(`${baseName}_screenshot_${i + 1}.png`, data, { base64: true });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${baseName}_screenshots.zip`);
}
