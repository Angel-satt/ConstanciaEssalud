import type { ImageOverrides, PreviewImageSources } from "./types";

const defaultPreviewImages: PreviewImageSources = {
  headerLogo: "/assets/template/header-logo.png",
  footerLeft: "/assets/template/footer-left.png",
  footerRight: "/assets/template/footer-right.png",
};

export function getPreviewImages(
  overrides: ImageOverrides,
  urls: { headerLogo?: string; footerLeft?: string; footerRight?: string },
): PreviewImageSources {
  return {
    headerLogo: overrides.headerLogo && urls.headerLogo ? urls.headerLogo : defaultPreviewImages.headerLogo,
    footerLeft: overrides.footerLeft && urls.footerLeft ? urls.footerLeft : defaultPreviewImages.footerLeft,
    footerRight: overrides.footerRight && urls.footerRight ? urls.footerRight : defaultPreviewImages.footerRight,
  };
}

export function ensureObjectUrl(file?: File): string | undefined {
  if (!file) return undefined;
  return URL.createObjectURL(file);
}
