import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import * as XLSX from 'xlsx';

// Keep spreadsheet generation bundled with the APK, so it works offline.
window.AAKAIRI_XLSX = XLSX;

// Save the generated file in the app cache, then open Android's native share sheet.
// The user can choose Files/Downloads, Drive, or another destination.
window.aakairiNativeExport = async (blob, filename) => {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  const base64 = btoa(binary);
  const saved = await Filesystem.writeFile({
    path: filename,
    data: base64,
    directory: Directory.Cache,
    recursive: true
  });
  await Share.share({
    title: filename,
    text: 'Fichier exporté depuis AAKAIRI',
    url: saved.uri,
    dialogTitle: 'Enregistrer ou partager le fichier'
  });
  return true;
};
