"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { products } from "@wix/stores";
import { wixImage } from "@/lib/wixImage";

const getVideoUrl = (item: any): string | undefined => item?.video?.files?.[0]?.url ?? item?.video?.url;
const getVideoThumb = (item: any): string | undefined => item?.video?.thumbnail?.url ?? item?.thumbnail?.url;

const ProductImages = ({
  items,
  selectedColor,
  selectedVariant,
}: {
  items: any[];
  selectedColor: string;
  selectedVariant?: products.Variant;
}) => {
  const [index, setIndex] = useState(0);

  // Keep images and videos, drop anything else
  const media = (items ?? []).filter(
    (item) => item?.image?.url || getVideoUrl(item)
  );

  useEffect(() => {
    setIndex(0);
  }, [selectedColor, items]);

  useEffect(() => {
    media.slice(0, 4).forEach((item) => {
      if (item?.image?.url) {
        const img = new window.Image();
        img.src = wixImage(item.image.url, 1000, 1200);
      }
    });
  }, [items]);

  if (!media.length) return null;

  const current = media[index];
  const currentVideo = getVideoUrl(current);

  return (
    <div className="flex flex-col">
      <div className="h-[600px] relative">
        {currentVideo ? (
          <video
            key={currentVideo}
            src={currentVideo}
            poster={getVideoThumb(current)}
            controls
            playsInline
            className="w-full h-full object-cover rounded-md"
          />
        ) : (
          <Image
            src={wixImage(current.image.url, 1000, 1200)}
            alt="product"
            fill
            sizes="60vw"
            priority
            className="object-cover rounded-md"
          />
        )}
      </div>

      <div className="grid grid-cols-6 gap-x-4 gap-y-8 mt-8">
        {media.map((item: any, i: number) => {
          const videoUrl = getVideoUrl(item);
          const thumb = videoUrl ? getVideoThumb(item) : item.image.url;

          return (
            <div
              className="h-32 relative cursor-pointer"
              key={item._id ?? i}
              onClick={() => setIndex(i)}
            >
              {thumb ? (
                <Image
                  src={wixImage(thumb, 500, 500)}
                  alt={item.title || "product"}
                  fill
                  sizes="120px"
                  className="object-cover rounded-md"
                />
              ) : (
                <div className="w-full h-full rounded-md bg-gray-200 flex items-center justify-center text-xs">
                  Video
                </div>
              )}
              {videoUrl && (
                <span className="absolute bottom-1 right-1 bg-black/50 text-white text-[10px] px-1 rounded">
                  ▶
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductImages;