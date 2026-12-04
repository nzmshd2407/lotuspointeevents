import { useRef } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type GalleryImage = { src: string; label: string };

export default function GalleryLightbox({ images, index, onClose, onPrevious, onNext, returnFocus }: {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  returnFocus: HTMLElement | null;
}) {
  const touchStart = useRef<number | null>(null);
  const image = index === null ? undefined : images[index];

  return (
    <DialogPrimitive.Root open={Boolean(image)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="gallery-lightbox-overlay fixed inset-0 z-[100]" />
        <DialogPrimitive.Content
          className="gallery-lightbox fixed inset-0 z-[101] flex items-center justify-center"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocus?.focus({ preventScroll: true });
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") { event.preventDefault(); onPrevious(); }
            if (event.key === "ArrowRight") { event.preventDefault(); onNext(); }
          }}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX;
            if (touchStart.current !== null && end !== undefined && Math.abs(touchStart.current - end) >= 50) {
              if (touchStart.current > end) onNext(); else onPrevious();
            }
            touchStart.current = null;
          }}
          onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
        >
          <DialogPrimitive.Title className="sr-only">Venue gallery</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Enlarged venue image</DialogPrimitive.Description>
          <Button type="button" variant="ghost" size="icon" aria-label="Close gallery image" onClick={onClose}
            className="gallery-lightbox-control absolute top-6 right-6 z-10 h-11 w-11 rounded-full">
            <X className="!h-6 !w-6" />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Previous image" onClick={onPrevious}
            className="gallery-lightbox-control absolute left-4 md:left-8 z-10 h-12 w-12 rounded-full">
            <ChevronLeft className="!h-7 !w-7" />
          </Button>
          {image && (
            <div className="max-w-5xl max-h-[85dvh] px-16">
              <img src={image.src} alt={image.label} className="max-w-full max-h-[80dvh] object-contain rounded-lg shadow-2xl" />
              <div aria-live="polite" aria-atomic="true">
                <p className="gallery-lightbox-caption text-center font-serif text-lg mt-4">{image.label}</p>
                <p className="gallery-lightbox-count text-center text-xs mt-1">{(index ?? 0) + 1} / {images.length}</p>
              </div>
            </div>
          )}
          <Button type="button" variant="ghost" size="icon" aria-label="Next image" onClick={onNext}
            className="gallery-lightbox-control absolute right-4 md:right-8 z-10 h-12 w-12 rounded-full">
            <ChevronRight className="!h-7 !w-7" />
          </Button>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}