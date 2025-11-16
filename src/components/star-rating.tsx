"use client";

import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  maxRating?: number;
  starSize?: number;
  className?: string;
};

export function StarRating({ rating, maxRating = 5, starSize = 20, className }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = maxRating - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn("flex items-center gap-1 text-amber-400", className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} fill="currentColor" size={starSize} />
      ))}
      {halfStar && <StarHalf key="half" fill="currentColor" size={starSize} />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} size={starSize} />
      ))}
    </div>
  );
}
