import type { RefObject } from "react";
import type { Swiper as SwiperType } from "swiper";
export interface Slide {
  id: number;
  title: string;
  description: string;
  image: string;
  buttonText: string;
  buttonLink: string;
}

export interface TextSliderProps {
  slide: Slide;
}

export interface ImageSliderProps {
  slides: Slide[];
  onSlideChange: (index: number) => void;
  swiperRef: RefObject<SwiperType | null>;
}

export interface CounterProps {
  current: number;
  total: number;
}

export interface ProgressBarProps {
  current: number;
  total: number;
}

export interface NavigationProps {
  onPrev: () => void;
  onNext: () => void;
}
