const REPOSITORY = "/assets/img";

export function imageUrl(path) {
  return `${REPOSITORY}/${path}`;
}

export const heroBackground = imageUrl("hero-bg.png");
