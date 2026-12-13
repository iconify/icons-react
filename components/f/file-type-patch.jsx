import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.arv8vqxqi {
  stroke-width: var(--svg-stroke-width--0-75px, 0.75px);
}

.c2p22m35k {
  stroke: var(--svg-color--925e4b, #925e4b);
  stroke-linecap: round;
}

.cuc441bdr {
  stroke: var(--svg-color--bd7a62, #bd7a62);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--0-56px, 0.56px);
  d: path("M20.29 13.4h0m.9.67h0m-1.77-1.33h0m-.87-.7h0m-.89-.7h0m3.15 4.15h0m-.88-.72h0m-.86-.68h0m-.89-.68h0m-.87-.7h0m3.14 3.97h0m-4.05-4.65h0M19.58 16h0m-.87-.69h0m-.87-.68h0m-.89-.68h0m-.87-.7h0m3.2 3.92h0m-.88-.65h0m-.87-.68h0m-.87-.68h0m-.89-.7h0m-.86-.68h0m3.08 4.18h0m-.87-.68h0m-.88-.68h0m-.88-.7h0m-.87-.68h0m-.91-.69h0m3.11 4.22h0m-.88-.73h0m-.87-.68h0m-.87-.68h0m-.88-.69h0m3.19 4.25h0m-.9-.69h0m-.88-.68h0m-.87-.69h0m-.88-.68h0m-.88-.68h0m3.09 4.15h0m-.88-.66h0m-.87-.69h0m-.9-.69h0");
}

.f76njrbpi {
  d: path("M27.71 6.72c-1.43-1.7-3.07-2.65-3.84-2.24L2.82 22.11a1 1 0 0 0-.23.9l-.03.08a5 5 0 0 0 .66 1.78l.26.43a11 11 0 0 0 .8 1.11a6.2 6.2 0 0 0 3.27 2.33l.29.01a1 1 0 0 0 .4-.15l20.94-17.57c.4-.33.3-1.13-.09-2.08l-.23-.45a10 10 0 0 0-1.15-1.77z");
}

.idyzsj60g {
  fill: var(--svg-color--a76c58, #a76c58);
  d: path("M17.79 11.4q-.2-.06-.32 0l-6.2 5.2c-.32.28.24 1.5 1.28 2.73a5 5 0 0 0 2.2 1.75a7 7 0 0 1-1.98-1.7c-1.04-1.23-1.6-2.44-1.27-2.72z");
}

.j_ie2abqt {
  d: path("m20.19 12.83l.22.27c1.02 1.22 1.58 2.43 1.25 2.7l-6.43 5.41c-.33.28-1.43-.48-2.45-1.7l-.22-.28c-1.03-1.21-1.59-2.42-1.26-2.7l6.44-5.4c.33-.28 1.42.48 2.45 1.7");
}

.jhveqvbfd {
  fill: var(--svg-color--d7a08e, #d7a08e);
  d: path("M15.2 20.99q.2.06.31-.01l6.2-5.2c.33-.28-.24-1.5-1.27-2.73a5 5 0 0 0-2.21-1.74A7 7 0 0 1 20.2 13c1.04 1.23 1.6 2.44 1.27 2.72z");
}

.lp5cff75s {
  fill: var(--svg-color--000, #000);
  d: path("M28.1 7.88h0m-.87-.65h0m-.88-.68h0m-.88-.7h0m-.87-.67h0m4.01 4.8h0m-.87-.7h0m-.88-.68h0m-.88-.69h0m-.87-.68h0m3.3 3.95h0m-4.18-4.63h0m3.29 3.98h0m-4.16-4.67h0m3.16 3.95h0m-.88-.68h0m-.89-.68h0m-.87-.7h0m3.24 3.98h0m-4.1-4.64h0m3.23 3.96h0m-4.1-4.65h0m3.23 3.97h0m-.88-.7h0M23.63 9h0m-.88-.68h0m-.88-.7h0m3.97 4.87h0m-.87-.7h0m-.89-.67h0m-.87-.7h0m-.87-.68h0m-.88-.66h0m-.88-.7h0m3.96 4.86h0m-.88-.68h0m-.87-.7h0m-.88-.68h0m-.88-.69h0m-.86-.68h0m4.04 4.92h0m-4.94-5.61h0m4.06 4.92h0m-.88-.68h0m-.88-.68h0m-.88-.7h0m-.88-.67h0m-.87-.68h0m3.96 4.85h0m-4.83-5.54h0m3.96 4.88h0m-.88-.71h0m-.88-.68h0m-2.63-2.03h0m4.02 4.77h0m-1.24.52h0m-4.02-4.63h0m3.73 5.84h0m-4.96-5.32h0m-.29 1.21h0m3.96 4.87h0m-4.85-5.56h0m-.4 1.43h0m3.96 4.88h0M12.3 15.3h0m4.03 4.92h0m-.42 1.44h0m-4.83-5.54h0m3.95 4.86h0m-2.63-2.06h0m-.87-.68h0m-.88-.68h0m4.02 4.79h0M9.8 16.88h0m4 4.78h0m-.88-.68h0m-.87-.68h0m-.88-.7h0m-.88-.67h0m3.16 3.94h0m-4.03-4.63h0m3.15 3.94h0m-.88-.68h0m-.87-.69h0m-.89-.68h0m3.26 3.94h0m-4.13-4.63h0m3.25 3.93h0m-4.12-4.62h0m3.25 3.94h0m-.86-.69h0m-.87-.69h0m-.89-.68h0m-.87-.69h0m3.96 4.86h0m-4.84-5.55h0m3.96 4.87h0m-.87-.7h0m-.89-.65h0m-.87-.69h0m-.87-.68h0m-.89-.69h0m3.97 4.86h0M5.77 20h0m3.96 4.87h0m-.88-.68h0m-.87-.69h0m-.88-.69h0m-.87-.68h0m-.88-.68h0m4.05 4.91h0m-.89-.68h0M7.64 25h0m-.88-.69h0m-.86-.65h0m-.89-.74h0m-.87-.65h0m3.96 4.85h0m-.88-.68h0m-.87-.69h0m-.88-.68h0m-.88-.69h0m-.87-.7h0m3.13 4.12h0m-.87-.68h0m-.85-.67h0m-.9-.7h0M23.57 4.47h0m-2.6 2.45h0m-1.27.73h0m-2.92 3.07h0m-1.29.68h0m-2.81 2.47h0m-1.26.71h0M8.59 17.6h0m-4.15 3.18h0m-1.19.82h0m-.41 1.43h0m.53 2.1h0m4.38 3.38h0m1.23-.68h0m1.31-.76h0m4.07-3.53h0m2.87-2.62h0m1.23-.85h0m2.83-2.73h0m1.24-.46h0m2.86-3h0m1.36-.73h0m2.28-4.49h0");
}

.p9qgz0b9p {
  fill: var(--svg-color--db9275, #db9275);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--0-19px, 0.19px);
}

.r-zwstrkd {
  fill: var(--svg-color--c47f67, #c47f67);
}

.r5hxtnqfa {
  stroke: var(--svg-color--000, #000);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--0-37px, 0.37px);
}

.wycjhibbk {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h32v32H0z");
}
</style><defs><clipPath id="SVGTybqRcsL"><path id="SVGerj2RdDE" class="f76njrbpi"/></clipPath><clipPath id="SVGMJZC5cyt"><path id="SVGDiWiZyiK" class="j_ie2abqt"/></clipPath><mask id="SVGaovfIbgb"><path class="wycjhibbk"/><g class="r5hxtnqfa"><path id="SVG3uB5CbSb" class="lp5cff75s"/></g></mask><g id="SVGeS3jpyPs"><g mask="url(#SVGaovfIbgb)" class="c2p22m35k"><use href="#SVGerj2RdDE" class="p9qgz0b9p"/><use clip-path="url(#SVGTybqRcsL)" href="#SVG3uB5CbSb" class="arv8vqxqi"/></g><use href="#SVGDiWiZyiK" class="r-zwstrkd"/><path clip-path="url(#SVGMJZC5cyt)" class="cuc441bdr"/><path class="idyzsj60g"/><path class="jhveqvbfd"/></g></defs><use href="#SVGeS3jpyPs" transform="translate(-.54 -1.13)scale(1.034)"/>`,
		"fallback": "vscode-icons:file-type-patch",
	});
}

export default Component;
