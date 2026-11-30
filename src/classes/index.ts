import type { SlideDef } from "../deck/steps";
import { agendaSlide, introSlides } from "./intro";
import { s1Slides } from "./s1-object";
import { s2Slides } from "./s2-struct";
import { s3Slides } from "./s3-encaps";
import { s4Slides } from "./s4-life";
import { s5Slides } from "./s5-memory";
import { s6Slides, summarySlide } from "./s6-examples";
import { outroSlide } from "./outro";

export const SLIDES: SlideDef[] = [
  ...introSlides,
  agendaSlide(0),
  ...s1Slides,
  agendaSlide(1),
  ...s2Slides,
  agendaSlide(2),
  ...s3Slides,
  agendaSlide(3),
  ...s4Slides,
  agendaSlide(4),
  ...s5Slides,
  agendaSlide(5),
  ...s6Slides,
  summarySlide,
  outroSlide,
];
