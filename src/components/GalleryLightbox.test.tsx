import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import GalleryLightbox from "./GalleryLightbox";

afterEach(cleanup);

describe("gallery interaction", () => {
  const images = [{ src: "/test.jpg", label: "Test venue" }];

  it("moves images with arrow keys and dismisses with Escape", () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    const onClose = vi.fn();
    render(<GalleryLightbox images={images} index={0} onPrevious={onPrevious} onNext={onNext} onClose={onClose} returnFocus={null} />);
    const dialog = screen.getByRole("dialog");
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("navigates a swipe that starts at the left edge", () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    render(<GalleryLightbox images={images} index={0} onPrevious={onPrevious} onNext={onNext} onClose={vi.fn()} returnFocus={null} />);
    const dialog = screen.getByRole("dialog");
    fireEvent.touchStart(dialog, { touches: [{ clientX: 0, clientY: 0 }], changedTouches: [{ clientX: 0, clientY: 0 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 90 }] });
    expect(onPrevious).toHaveBeenCalledTimes(1);
    expect(onNext).not.toHaveBeenCalled();
  });
});