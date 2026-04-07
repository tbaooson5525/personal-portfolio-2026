type IntroState = {
  opacity: number;
  filter: string;
  transform: string;
};

type IntroAnimation = {
  initial: IntroState;
  animate: IntroState;
};

export const INTRO_ANIMATION: IntroAnimation = {
  initial: {
    opacity: 0.001,
    filter: "blur(10px)",
    transform: "matrix(0.95, 0, 0, 0.95, 0, 10)",
  },
  animate: {
    opacity: 1,
    filter: "blur(0px)",
    transform: "matrix(1, 0, 0, 1, 0, 0)",
  },
};
