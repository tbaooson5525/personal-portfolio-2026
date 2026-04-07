import { archiveItems, picsumUrl } from "@/lib/data";
import { motion } from "unframer";

interface LightboxProps {
  items: typeof archiveItems;
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const current = items[index];
  const total = items.length;

  return (
    <motion.div
      className='fixed inset-0 z-9999 flex items-center justify-center'
      style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      {/* Close */}
      <button
        className='absolute top-5 right-5 text-(--text-secondary) hover:text-(--text-primary) transition-colors text-body-upper cursor-pointer'
        onClick={onClose}
      >
        Close
      </button>

      {/* Prev */}
      <button
        className='absolute left-5 top-1/2 -translate-y-1/2 text-(--text-secondary) hover:text-(--text-primary) transition-colors text-body-upper cursor-pointer select-none'
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
      >
        ←
      </button>

      {/* Image + caption */}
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

      {/* Next */}
      <button
        className='absolute right-5 top-1/2 -translate-y-1/2 text-(--text-secondary) hover:text-(--text-primary) transition-colors text-body-upper cursor-pointer select-none'
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
      >
        →
      </button>

      {/* Counter */}
      <span
        className='absolute bottom-5 left-1/2 -translate-x-1/2 text-body-upper'
        style={{ color: "var(--text-secondary)" }}
      >
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </motion.div>
  );
}
