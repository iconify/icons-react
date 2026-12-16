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

.h-qbokykk {
  d: path("M30.6 125a5.6 5.6 0 0 1-3.14 1.23H23.4q-.85 0-1.35-.3t-.8-.93L.45 86.4a.4.4 0 0 1-.1-.3v-.4q0-.6.4-1q.5-.4 1.55-.4h25q2.3 0 3 1.2L43 110.2l35.84-24.66q1.8-1.2 3.8-1.2h4q.75 0 .75.65q0 .5-1 1.3zm55.8 1q-3.2 0-5.7-1a12 12 0 0 1-4.1-2.8a12 12 0 0 1-2.5-4.2q-.9-2.5-.9-5.3q.04-3.63 1.27-7.12a30 30 0 0 1 3.38-6.7a36 36 0 0 1 5.2-5.9a35 35 0 0 1 14-7.7a28 28 0 0 1 8.03-1.2h30q3.4 0 5.8 1q2.5 1 4.2 2.7a11 11 0 0 1 2.52 4.16q.9 2.4.9 5.2q0 3.7-1.3 7.2a28 28 0 0 1-3.47 6.72a36 36 0 0 1-5.2 6a38 38 0 0 1-6.6 4.7a38 38 0 0 1-7.5 3.1a29 29 0 0 1-8 1zm37-25.1q2.03-4.3 2.03-6.46q0-1.78-1.3-2.46q-1.2-.7-3.7-.7h-8q-2 0-3.7.5a7 7 0 0 0-2.73 1.56q-1.3 1.1-2.5 2.95a37 37 0 0 0-2.4 4.6l-3 6.7q-2.3 5.2-2.3 8q0 1.7 1 2.5q1 .7 3 .7h8.5q1.87 0 3.47-.56q1.6-.6 3-1.9a13 13 0 0 0 2.9-3.45q1.35-2.15 2.77-5.29zM144 126q-1.1 0-1.1-.7q0-.4.17-.96l17.3-38.7q.7-1.6 2.3-1.6h21.1q1.2 0 1.2.8q0 .37-.23.8l-17.2 38.7q-.74 1.66-2.34 1.66zm30 0q-1.1 0-1.1-.7q0-.4.17-.96l17.3-38.7q.7-1.6 2.3-1.6h49.4q3.24 0 5.7.98c2.46.98 3 1.58 4.12 2.77a11 11 0 0 1 2.52 4.12q.87 2.4.87 5.23q0 3.8-1.3 7.4a28 28 0 0 1-3.56 6.74a33 33 0 0 1-5.3 5.9a36 36 0 0 1-6.6 4.7a37 37 0 0 1-7.3 3a28 28 0 0 1-8 1zm53.5-25.1q2-4.4 2-6.5q-.03-1.74-1.26-2.42t-3.6-.7h-12.5l-12.2 27.5h12.4q1.88.02 3.47-.53a10 10 0 0 0 3-1.9q1.5-1.4 2.8-3.45q1.5-2.15 2.9-5.3z");
}

.j5nylu5qv {
  fill: var(--svg-color--7adc96, #7adc96);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.m-w0k3bjc {
  fill: var(--svg-color--7adc96, #7adc96);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.otj2fmb1f {
  cx: 128px;
  cy: 105px;
  r: 33.5px;
  fill: var(--svg-color--abc2ab, #abc2ab);
}

.vmllh4cbn {
  fill: var(--svg-color--478061, #478061);
  d: path("m189 191l-23.9-23.9a71.95 71.95 0 0 1-109.5-61.4c0-13.2 3.7-26.2 10.6-37.4L42.3 44.4a105.6 105.6 0 0 0-19.9 61.4c0 58.1 47.1 105 105 105c22 0 43.5-7 61.4-19.9z");
}
</style><path class="m-w0k3bjc"/><path class="j5nylu5qv"/><g transform="translate(10.13 13.55)scale(.07724)"><use href="#SVGfnSwCeWI" class="aql7dnt-u"/><g id="SVGfnSwCeWI"><path class="e0d6f007t"/><path class="vmllh4cbn"/><circle class="otj2fmb1f"/><path class="h-qbokykk"/></g></g>`,
		"fallback": "vscode-icons:folder-type-void-opened",
	});
}

export default Component;
