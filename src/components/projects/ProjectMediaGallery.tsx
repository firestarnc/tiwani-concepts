"use client";

import { useState } from "react";
import { Maximize2, X, Image as ImageIcon, Film, Play } from "lucide-react";
import type { ProjectMediaItem } from "@/lib/projects";

interface ProjectMediaGalleryProps {
  projectTitle: string;
  media: ProjectMediaItem[];
}

export default function ProjectMediaGallery({
  projectTitle,
  media,
}: ProjectMediaGalleryProps) {
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [lightboxItem, setLightboxItem] = useState<ProjectMediaItem | null>(
    null
  );

  if (!media || media.length === 0) return null;

  const isVideoItem = (item: ProjectMediaItem) =>
    item.media_type === "video" || /\.(webm|mp4|mov)$/i.test(item.url);

  const photoCount = media.filter((m) => !isVideoItem(m)).length;
  const videoCount = media.filter((m) => isVideoItem(m)).length;

  const filteredMedia = media.filter((item) => {
    if (filter === "video") return isVideoItem(item);
    if (filter === "image") return !isVideoItem(item);
    return true;
  });

  return (
    <div className="pt-8 border-t border-sand space-y-6">
      {/* Section Header + Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
            Site Documentation
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-obsidian mt-1">
            Construction Stages, Photos & Videos
          </h3>
        </div>

        {photoCount > 0 && videoCount > 0 && (
          <div className="inline-flex border border-sand bg-white p-1 self-start">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                filter === "all"
                  ? "bg-obsidian text-brass"
                  : "text-gray-600 hover:text-obsidian"
              }`}
            >
              All ({media.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("image")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                filter === "image"
                  ? "bg-obsidian text-brass"
                  : "text-gray-600 hover:text-obsidian"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Photos ({photoCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter("video")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                filter === "video"
                  ? "bg-obsidian text-brass"
                  : "text-gray-600 hover:text-obsidian"
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Videos ({videoCount})
            </button>
          </div>
        )}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filteredMedia.map((item) => {
          const isVideo = isVideoItem(item);

          return (
            <figure
              key={item.id}
              className="group bg-white border border-sand overflow-hidden flex flex-col"
            >
              {isVideo ? (
                <div className="relative h-56 sm:h-64 bg-obsidian">
                  <video
                    src={item.url}
                    poster={item.poster_url || undefined}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 bg-obsidian/90 border border-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brass">
                    <Play className="w-3 h-3 fill-brass" />
                    Video
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative h-56 sm:h-64 bg-charcoal overflow-hidden block w-full text-left cursor-zoom-in"
                >
                  <img
                    src={item.url}
                    alt={item.caption || `${projectTitle} — ${item.stage}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 bg-obsidian/85 text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4 text-brass" />
                  </span>
                </button>
              )}

              <figcaption className="p-4 flex items-center justify-between gap-2 text-xs border-t border-sand mt-auto">
                <span className="text-gray-700">
                  {item.caption || projectTitle}
                </span>
                <span className="bg-stone border border-sand px-2.5 py-1 font-semibold uppercase tracking-wider text-obsidian shrink-0">
                  {item.stage}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Fullscreen Lightbox for Photos */}
      {lightboxItem && !isVideoItem(lightboxItem) && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 bg-white/10 hover:bg-brass text-white hover:text-obsidian p-2.5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full space-y-3"
          >
            <img
              src={lightboxItem.url}
              alt={
                lightboxItem.caption ||
                `${projectTitle} — ${lightboxItem.stage}`
              }
              className="w-full max-h-[80vh] object-contain border border-white/15 bg-black"
            />
            <div className="flex items-center justify-between text-xs text-gray-300">
              <span className="font-semibold text-white">
                {lightboxItem.caption || projectTitle}
              </span>
              <span className="text-brass uppercase tracking-wider">
                {lightboxItem.stage}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}