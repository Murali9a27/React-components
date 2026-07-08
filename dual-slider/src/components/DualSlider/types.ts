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
}

export interface CounterProps {
  current: number;
  total: number;
}