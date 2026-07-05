// Right image slider

import Image from "next/image";
import { ImageSliderProps } from "../types";

export default function ImageSlider({
slide,
}: ImageSliderProps) {

return(

<Image

src={slide.image}

alt={slide.title}

fill

priority  //`loading="eager"` property if this image is above the fold

/>

);

}