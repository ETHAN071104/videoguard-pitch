import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';

const DEFAULT_PROMPT_TEXT = '"Describe your interactive prompt example here."';

export type MediaKind = 'image' | 'video' | 'audio';

export interface UploadedAsset {
  url: string;
  kind: MediaKind;
  name: string;
}

interface MediaContextValue {
  assets: Record<string, UploadedAsset>;
  setAsset: (slotId: string, file: File) => void;
  clearAsset: (slotId: string) => void;
  promptText: string;
  setPromptText: (text: string) => void;
}

const MediaContext = createContext<MediaContextValue>({
  assets: {},
  setAsset: () => {},
  clearAsset: () => {},
  promptText: DEFAULT_PROMPT_TEXT,
  setPromptText: () => {},
});

function detectKind(file: File): MediaKind {
  if (file.type.startsWith('video/')) return 'video';
  if (file.type.startsWith('audio/')) return 'audio';
  return 'image';
}

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = useState<Record<string, UploadedAsset>>({});
  const [promptText, setPromptText] = useState(DEFAULT_PROMPT_TEXT);

  const setAsset = useCallback((slotId: string, file: File) => {
    const url = URL.createObjectURL(file);
    const kind = detectKind(file);
    setAssets((prev) => {
      if (prev[slotId]?.url) {
        URL.revokeObjectURL(prev[slotId].url);
      }
      return {
        ...prev,
        [slotId]: { url, kind, name: file.name },
      };
    });
  }, []);

  const clearAsset = useCallback((slotId: string) => {
    setAssets((prev) => {
      const next = { ...prev };
      if (next[slotId]?.url) {
        URL.revokeObjectURL(next[slotId].url);
      }
      delete next[slotId];
      return next;
    });
  }, []);

  return (
    <MediaContext.Provider
      value={{ assets, setAsset, clearAsset, promptText, setPromptText }}
    >
      {children}
    </MediaContext.Provider>
  );
}

export function useMedia() {
  return useContext(MediaContext);
}

interface MediaDropZoneProps {
  slotId: string;
  accept: string;
  className?: string;
  placeholder: React.ReactNode;
  defaultSrc?: string;
  defaultPoster?: string;
  defaultAlt?: string;
  autoPlayVideo?: boolean;
  showVideoControls?: boolean;
  hideUploadUntilHover?: boolean;
  isStatic?: boolean;
  uploadLabel?: string;
  mediaClassName?: string;
}

export function MediaDropZone({
  slotId,
  accept,
  className = '',
  placeholder,
  defaultSrc,
  defaultPoster,
  defaultAlt = 'Slide media',
  autoPlayVideo = true,
  showVideoControls = true,
  hideUploadUntilHover = true,
  isStatic = false,
  uploadLabel = 'ADD MEDIA',
  mediaClassName = 'h-full w-full object-cover',
}: MediaDropZoneProps) {
  const { assets, setAsset, clearAsset } = useMedia();
  const asset = assets[slotId];
  const hasMedia = Boolean(asset || defaultSrc);
  const quietUpload = hasMedia || hideUploadUntilHover;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const defaultIsVideo = Boolean(defaultSrc && /\.(mp4|webm|mov)(\?|$)/i.test(defaultSrc));

  const handleFile = (file?: File | null) => {
    if (!file) return;
    setAsset(slotId, file);
  };

  return (
    <div
      className={`group relative overflow-hidden ${className} ${
        dragging ? 'ring-4 ring-croquet' : ''
      }`}
      onDragOver={(e) => {
        if (isStatic) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        if (isStatic) return;
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files?.[0];
        handleFile(file);
      }}
    >
      {asset ? (
        asset.kind === 'video' ? (
          <video
            src={asset.url}
            className={mediaClassName}
            controls={!isStatic && showVideoControls}
            autoPlay={!isStatic && autoPlayVideo}
            playsInline
            loop
            muted
          />
        ) : (
          <img src={asset.url} alt={asset.name} className={mediaClassName} />
        )
      ) : defaultSrc ? (
        defaultIsVideo ? (
          isStatic && defaultPoster ? (
            <img src={defaultPoster} alt={defaultAlt} className={mediaClassName} />
          ) : (
            <video
              src={defaultSrc}
              poster={defaultPoster}
              className={mediaClassName}
              controls={!isStatic && showVideoControls}
              autoPlay={!isStatic && autoPlayVideo}
              playsInline
              loop
              muted
              preload="metadata"
            />
          )
        ) : (
          <img src={defaultSrc} alt={defaultAlt} className={mediaClassName} />
        )
      ) : (
        placeholder
      )}

      {!isStatic && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />

          <div
            className={`no-print absolute right-2.5 top-2.5 z-30 flex items-center gap-1.5 transition-opacity duration-200 ${
              quietUpload ? 'opacity-0 group-hover:opacity-100' : 'opacity-80 group-hover:opacity-100'
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-paper/30 bg-surface/90 px-2.5 py-1 mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper backdrop-blur-md hover:border-accent hover:text-accent cursor-pointer shadow-sm"
              title="Drop or click to swap media"
            >
              <Upload className="h-3 w-3" />
              <span>{hasMedia ? 'SWAP' : uploadLabel}</span>
            </button>

            {asset && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clearAsset(slotId);
                }}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-paper/30 bg-surface/90 text-paper backdrop-blur-md hover:border-accent hover:text-accent cursor-pointer"
                aria-label="Reset to default media"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
