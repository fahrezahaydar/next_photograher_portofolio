'use client';

import { useEffect, useId, useRef } from 'react';
import type { PortfolioProject } from '@/types';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';

type ProjectLightboxProps = {
  projects: readonly PortfolioProject[];
  index: number | null;
  categoryTitle?: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function ProjectLightbox({
  projects,
  index,
  categoryTitle,
  onClose,
  onIndexChange,
}: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const project = index === null ? null : projects[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!project) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      className="m-auto w-[min(1100px,calc(100%-2rem))] rounded-panel border border-ink-12 bg-ink-03 p-0 text-white backdrop:bg-black/80"
    >
      {project ? (
        <div className="max-h-[90vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 border-b border-ink-12 p-5 md:p-6">
            <div>
              {categoryTitle ? <p className="type-eyebrow text-grey-50">{categoryTitle}</p> : null}
              <h2 id={titleId} className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-grey-50">{project.date}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-20 text-white transition-colors hover:bg-ink-15"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center justify-center bg-ink-06 p-4 md:p-6">
            <Photo
              image={project.image}
              sizes="(min-width: 1100px) 1000px, 100vw"
              className="mx-auto object-contain"
              style={{ width: 'auto', height: 'auto', maxHeight: '65vh', maxWidth: '100%' }}
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-ink-12 p-5 md:p-6">
            <button
              type="button"
              onClick={() => onIndexChange(Math.max(0, index! - 1))}
              disabled={index === 0}
              className="inline-flex items-center gap-2 text-sm font-medium text-white disabled:opacity-40"
            >
              <Icon name="arrow-left" className="h-4 w-4" />
              Previous
            </button>
            <p className="text-sm text-grey-50">
              {index! + 1} / {projects.length}
            </p>
            <button
              type="button"
              onClick={() => onIndexChange(Math.min(projects.length - 1, index! + 1))}
              disabled={index === projects.length - 1}
              className="inline-flex items-center gap-2 text-sm font-medium text-white disabled:opacity-40"
            >
              Next
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
