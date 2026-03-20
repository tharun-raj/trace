import ImageResizer from 'react-native-image-resizer';
import RNFS from 'react-native-fs';

export const prepareImageForScan = async (
  imagePath: string,
): Promise<string> => {
  // Resize to 512x512 to reduce API cost and latency
  const resized = await ImageResizer.createResizedImage(
    imagePath,
    512,
    512,
    'JPEG',
    80,
    0,
  );

  // Convert to base64
  const base64 = await RNFS.readFile(resized.uri, 'base64');
  return base64;
};