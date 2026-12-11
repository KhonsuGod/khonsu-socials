import manifestJson from "./gallery-manifest.json";

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  bytes: number;
  sourceFile: string;
}

export const galleryManifest = manifestJson as GalleryItem[];
