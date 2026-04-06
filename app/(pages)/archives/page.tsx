"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { archiveItems, picsumUrl } from "@/lib/data";
import ArchiveItem from "@/components/framer/archive-item-component";
import SectionTitle from "@/components/common/SectionTitle";
import SectionWrapper from "@/components/common/SectionWrapper";

export default function ArchivesPage() {
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });
  const { open, index } = lightbox;
  const total = archiveItems.length;

  const close = () => setLightbox((s) => ({ ...s, open: false }));
  const prev = useCallback(
    () => setLightbox((s) => ({ ...s, index: (s.index - 1 + total) % total })),
    [total],
  );
  const next = useCallback(
    () => setLightbox((s) => ({ ...s, index: (s.index + 1) % total })),
    [total],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) =>
      (
        ({ Escape: close, ArrowLeft: prev, ArrowRight: next }) as Record<
          string,
          () => void
        >
      )[e.key]?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = archiveItems[index];
  return (
    <>
      <SectionWrapper
        className='border-t border-border pt-page-top pb-section-y'
        innerClassName=' flex flex-col gap-5'
      >
        {/* Title */}
        <SectionTitle text='The Archives' as='h1' />

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-2.5 gap-y-15'>
          {archiveItems.map((item, index) => (
            <ArchiveItem.Responsive
              key={item.id}
              title={item.title}
              image={{
                src: picsumUrl(item.imageId, 400, 500),
                alt: item.title,
              }}
              videoVisible={false}
              imageOverlay={() => setLightbox({ open: true, index: index })}
              className='w-full!'
            />
          ))}
        </div>
      </SectionWrapper>
      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className='fixed inset-0 z-9999 flex items-center justify-center'
            style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <button
              className='absolute top-5 right-5 text-(--text-secondary) hover:text-(--text-primary) transition-colors text-body-upper cursor-pointer'
              onClick={close}
            >
              Close
            </button>

            <button
              className='absolute left-5 top-1/2 -translate-y-1/2 text-(--text-secondary) hover:text-(--text-primary) transition-colors text-body-upper cursor-pointer select-none'
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
            >
              ←
            </button>

            <motion.div
              key={current.id}
              className='flex flex-col items-center gap-3 px-20'
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={picsumUrl(current.imageId, 800, 1000)}
                alt={current.title}
                className='max-h-[80vh] max-w-[80vw] w-auto h-auto object-contain'
                draggable={false}
              />
              <span
                className='text-body-upper text-center'
                style={{ color: "var(--text-secondary)" }}
              >
                {current.title}
              </span>
            </motion.div>

            <button
              className='absolute right-5 top-1/2 -translate-y-1/2 text-(--text-secondary) hover:text-(--text-primary) transition-colors text-body-upper cursor-pointer select-none'
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
            >
              →
            </button>

            <span
              className='absolute bottom-5 left-1/2 -translate-x-1/2 text-body-upper'
              style={{ color: "var(--text-secondary)" }}
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
