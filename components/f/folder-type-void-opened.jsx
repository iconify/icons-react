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
		"content": `<style>.aql7dnt-u {
  fill: none;
  stroke: var(--svg-color--fff, #fff);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--4px, 4px);
}

.e0d6f007t {
  fill: var(--svg-color--abc2ab, #abc2ab);
  d: path("M128 0c-22 .05-43.5 7.01-61.4 19.9l23.9 23.9A71.95 71.95 0 0 1 200 105.2a72 72 0 0 1-10.6 37.4l23.9 23.9a105.6 105.6 0 0 0 19.9-61.4c0-58.1-47.1-105-105-105z");
}

.j5nylu5qv {
  fill: var(--svg-color--7adc96, #7adc96);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.oifwqh1gr {
  d: path("M30.6 125a5.6 5.6 0 0 1-3.14 1.23H23.4q-.85 0-1.35-.3q-.5-.31-.8-.93L.45 86.4a.4.4 0 0 1-.12-.3v-.37q0-.62.43-.99q.49-.43 1.54-.43h25.3q2.02 0 2.64 1.23l12.8 24.7l35.8-24.7q1.78-1.23 3.75-1.23h4q.8 0 .8.68q0 .55-.99 1.35zm55.8 1q-3.2 0-5.66-.98a12 12 0 0 1-4.12-2.83A12 12 0 0 1 74.1 118q-.86-2.46-.86-5.3q0-3.63 1.23-7.12a30 30 0 0 1 3.38-6.7a36 36 0 0 1 5.16-5.9a35 35 0 0 1 14.02-7.74a28 28 0 0 1 8.05-1.17h30.1q3.26 0 5.72.98q2.52.99 4.18 2.77a11 11 0 0 1 2.52 4.12q.86 2.4.86 5.23q0 3.63-1.29 7.19a28 28 0 0 1-3.44 6.7a36 36 0 0 1-5.23 5.96a38 38 0 0 1-6.58 4.73a38 38 0 0 1-7.5 3.14a29 29 0 0 1-7.93 1.11zm37-25.1q2.03-4.3 2.03-6.46q0-1.78-1.29-2.46q-1.23-.68-3.69-.68h-8.36q-1.79 0-3.32.5a7.4 7.4 0 0 0-2.77 1.54q-1.29 1.1-2.52 2.95a37 37 0 0 0-2.4 4.6l-2.95 6.7q-2.34 5.24-2.34 7.88q0 1.78 1.05 2.58q1.05.73 3.01.73h8.42q1.9 0 3.5-.55q1.6-.61 3.07-1.9a13 13 0 0 0 2.83-3.45q1.35-2.15 2.77-5.29zM144 126q-1.1 0-1.11-.74q0-.37.18-.92l17.3-38.7q.74-1.6 2.34-1.6h21.1q1.17 0 1.17.8q0 .37-.24.8l-17.2 38.7q-.74 1.66-2.34 1.66zm30 0q-1.1 0-1.11-.74q0-.37.18-.92l17.3-38.7q.74-1.6 2.34-1.6h49.4q3.2 0 5.66.98c2.46.98 3.01 1.58 4.12 2.77a11 11 0 0 1 2.52 4.12q.87 2.4.87 5.23q0 3.75-1.3 7.38a28 28 0 0 1-3.56 6.76a33 33 0 0 1-5.3 5.9a36 36 0 0 1-6.57 4.67a37 37 0 0 1-7.38 3.01a28 28 0 0 1-7.75 1.11zm53.5-25.1q1.97-4.42 1.97-6.46q0-1.78-1.23-2.46t-3.57-.68h-12.5l-12.2 27.5h12.4q1.85 0 3.44-.55a10 10 0 0 0 3.01-1.9q1.47-1.36 2.83-3.45q1.42-2.15 2.83-5.29z");
}

.otj2fmb1f {
  cx: 128px;
  cy: 105px;
  r: 33.5px;
  fill: var(--svg-color--abc2ab, #abc2ab);
}

.xlulo_orm {
  fill: var(--svg-color--7adc96, #7adc96);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.y68n_gtun {
  fill: var(--svg-color--478061, #478061);
  d: path("m189 191l-23.9-23.9a71.95 71.95 0 0 1-109.5-61.4c.03-13.2 3.7-26.2 10.6-37.4L42.3 44.4a105.6 105.6 0 0 0-19.9 61.4c0 58.1 47.1 105 105 105c22-.05 43.5-7.01 61.4-19.9z");
}
</style><path class="xlulo_orm"/><path class="j5nylu5qv"/><g transform="translate(-1.54 -1.64)"><use width="100%" height="100%" href="#SVGlJqyxcik" class="aql7dnt-u"/><g id="SVGlJqyxcik" transform="translate(10.1 13.8)scale(.081)"><path class="e0d6f007t"/><path class="y68n_gtun"/><circle class="otj2fmb1f"/><path class="oifwqh1gr"/></g></g>`,
		"fallback": "vscode-icons:folder-type-void-opened",
	});
}

export default Component;
