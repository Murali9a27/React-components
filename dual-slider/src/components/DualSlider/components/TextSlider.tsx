// Left text slider

import { TextSliderProps } from "../types";

export default function TextSlider({
  slide,
}: TextSliderProps) {
  return (
    <div>

      <span>Featured Case Study</span>

      <h1>{slide.title}</h1>

      <p>{slide.description}</p>

      <a href={slide.buttonLink}>
        {slide.buttonText}
      </a>

    </div>
  );
}