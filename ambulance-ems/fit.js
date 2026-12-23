// Fits the whole demo app on the screen, so nobody has to scroll to see it.
// Big screens: a 390 x 844 phone in a frame, scaled down if it is too tall.
// Phones: the app fills the screen, zoomed out when there is less than 844 px.
const main = document.querySelector("main");
const phone = main.querySelector(".phone");
const frame = phone.querySelector("iframe");
const roomy = matchMedia("(min-width: 821px) and (min-height: 521px)");

const fit = () => {
  const w = main.clientWidth;
  const h = main.clientHeight;
  const framed = roomy.matches || w > h;
  phone.classList.toggle("framed", framed);
  let scale, width, height;
  if (framed) {
    const gap = h > 600 ? 48 : 12;
    scale = Math.min(1, (h - gap - 12) / 844);
    width = 390;
    height = 844;
  } else {
    scale = Math.min(1, h / 844);
    width = w / scale;
    height = h / scale;
  }
  phone.style.width = `${width * scale}px`;
  phone.style.height = `${height * scale}px`;
  frame.style.width = `${width}px`;
  frame.style.height = `${height}px`;
  frame.style.transform = `scale(${scale})`;
};
new ResizeObserver(fit).observe(main);
fit();
