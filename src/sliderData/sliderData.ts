import banner1 from "../assets/images/slider-img/black-electronics-s-1-img.png"
import banner2 from "../assets/images/slider-img/black-electronics-s-3-img-1.png"
import banner3 from "../assets/images/slider-img/MSI Twin-Fan RGB Graphics Card.png"

type TSliderItems = {
  id: number,
  image: string,
  title: string,
  subTitle: string
  description: string,
}

export const sliderData: TSliderItems[] = [
  {
    id: 1,
    image: banner1,
    title: "ATX Mid-Tower",
    subTitle: "NZXT H440 CASE",
    description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
  },
  {
    id: 2,
    image: banner2,
    title: "Asus Rog",
    subTitle: "Maximus IX",
    description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
  },
  {
    id: 3,
    image: banner3,
    title: "MSI Twin-Fan",
    subTitle: "RGB Graphics Card",
    description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
  },
]