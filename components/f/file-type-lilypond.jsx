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
		"content": `<style>.b7cfr6bzo {
  stop-color: var(--svg-color--ffa117, #ffa117);
}

.b9_muhbgx {
  stop-color: var(--svg-color--ffc00e, #ffc00e);
}

.ecasumboy {
  cx: 16px;
  cy: 19.43px;
  opacity: var(--svg-opacity--0-75, 0.75);
  rx: 14px;
  ry: 10.07px;
}

.fao1o1ssi {
  cx: 15.88px;
  cy: 19.05px;
  fill: var(--svg-color--80b48e, #80b48e);
  rx: 13.88px;
  ry: 10.07px;
}

.flqa1whgq {
  cx: 15.29px;
  cy: 14.46px;
  rx: 3.57px;
  ry: 3.76px;
}

.gh9effm9y {
  opacity: var(--svg-opacity--0-75, 0.75);
}

.hdmk8rbzl {
  fill: var(--svg-color--efe7e4, #efe7e4);
}

.i9kqj5bav {
  fill: var(--svg-color--000, #000);
  d: path("M22.4 15.2c-.63-2.26-3.94-4.54-3.94-4.54s-2.89-4.82-5.17-5.36c-2.72 4.34-1.39 12.06-1.39 12.06s7.64.95 10.5-2.16");
}

.ic065jo3j {
  fill: var(--svg-color--c8e5da, #c8e5da);
}

.ix6dq-a1n {
  fill: var(--svg-color--000, #000);
  d: path("M14 24.14c2.73-1.29 5.43-4.7 5.43-4.7s5.85-1.99 7.48-4.15a18 18 0 0 0-7.47-5.04s-.17-5.36-1.78-7.34c-1.74 1.28-4.35 6.84-4.35 6.84S7.28 8.7 5.2 9.47c1.37 3.96 5.62 7.34 5.62 7.34a55 55 0 0 0 3.19 7.33");
}

.jl1al0b3h {
  stop-color: var(--svg-color--ffdb06, #ffdb06);
}

.mb24wfbfl {
  fill: var(--svg-color--000, #000);
  d: path("M5.49 21.5c.75-2.95 4.84-7.2 4.84-7.2s-2.15-7.5-1.1-9.37c2.24-.16 8.06 5.2 8.06 5.2s6.48-2.4 9.17-1.48c-.26 2.82-4.16 4.89-4.16 4.89s.92 8.42-.35 11.08c-2.14.4-6.78-4.63-6.78-4.63s-7.52 4.15-9.68 1.51");
}

.mfsg-tbww {
  stop-color: var(--svg-color--fff100, #fff100);
}

.nw2eyhv7q {
  stop-color: var(--svg-color--ffac14, #ffac14);
}

.o6w3112lr {
  stop-color: var(--svg-color--ff9d18, #ff9d18);
}

.whm4q4bma {
  fill: var(--svg-color--000, #000);
  d: path("m19.51 21.81l.15-15.54l-.02-.07l-.05-.06a.1.1 0 0 0-.13 0L6.18 14.9a1 1 0 0 0-.27.31a.8.8 0 0 0 .05.8a1 1 0 0 0 .3.28l12.5 6.04a.5.5 0 0 0 .5-.04l.18-.2l.07-.27Z");
}

.wl4bkdr9e {
  fill: var(--svg-color--94a39d, #94a39d);
}

.wsv7zibci {
  fill: var(--svg-color--f8ece7, #f8ece7);
}
</style><defs><radialGradient id="SVGl0Nyxess" cy=".51"><stop offset="0" class="o6w3112lr"/><stop offset=".22" class="b7cfr6bzo"/><stop offset=".44" class="nw2eyhv7q"/><stop offset=".65" class="b9_muhbgx"/><stop offset=".86" class="jl1al0b3h"/><stop offset="1" class="mfsg-tbww"/></radialGradient></defs><ellipse class="ecasumboy"/><ellipse class="fao1o1ssi"/><use href="#SVG70Mu7Mxw" transform="matrix(1.0299 .0013 .0016 1.0202 -.44 -.09)" class="gh9effm9y"/><g class="wl4bkdr9e"><path id="SVG70Mu7Mxw" class="mb24wfbfl"/></g><use href="#SVGCOe59S7r" transform="matrix(1.04 -.0006 .0007 1.0415 -.54 -.55)" class="gh9effm9y"/><g class="ic065jo3j"><path id="SVGCOe59S7r" class="ix6dq-a1n"/></g><use href="#SVGx83iOc6q" transform="matrix(1.0406 .002 .0016 1.0425 -.61 -.51)" class="gh9effm9y"/><g class="hdmk8rbzl"><path id="SVGx83iOc6q" class="i9kqj5bav"/></g><use href="#SVGKUYRdcwc" transform="matrix(1.0357 0 0 1.036 -.37 -.51)" class="gh9effm9y"/><g class="wsv7zibci"><path id="SVGKUYRdcwc" class="whm4q4bma"/></g><ellipse fill="url(#SVGl0Nyxess)" class="flqa1whgq"/>`,
		"fallback": "vscode-icons:file-type-lilypond",
	});
}

export default Component;
