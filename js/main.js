import Splide from "@splidejs/splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";

const headSlider = new Splide("#headSlider", {
  label: "Head Slider ",
  type: "loop",
  perPage: 1,
  arrows: false,
  releaseWheel: true,
  autoplay: true,
  interval: 3000,
  speed: 1200,
  pauseOnFocus: true,
  easing: "cubic-bezier(0.25, 1, 0.5, 1)",
});

headSlider.mount();

const clientsSlider = new Splide("#clientsSlider", {
  label: "Clients Slider ",
  type: "loop",
  perPage: 7,
  gap: "136px",
  drag: "free",
  focus: "center",
  autoScroll: {
    speed: 0.8,
    pauseOnHover: false,
  },
  arrows: false,
  pagination: false,
  releaseWheel: true,
});

clientsSlider.mount({ AutoScroll });
