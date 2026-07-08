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
<<<<<<< HEAD
=======
  onSlideChange: (index: number) => void;
>>>>>>> 42a2448 (feat: synchronize text and image sliders)
}

export interface CounterProps {
  current: number;
  total: number;
}