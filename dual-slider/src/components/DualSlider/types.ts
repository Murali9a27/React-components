export interface Slide {
  id: number;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string;
}

export interface TextSliderProps {
  slide: Slide;
}

export interface ImageSliderProps {
  slide: Slide;
}

export interface CounterProps {
  current: number;
  total: number;
}