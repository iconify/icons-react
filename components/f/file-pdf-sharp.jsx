import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ss_p3v_zw {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 23L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.0829 15.25L11.9995 15.25C13.058 15.25 13.9161 16.1081 13.9161 17.1667L13.9161 20.3333C13.9161 21.3919 13.058 22.25 11.9995 22.25L10.0829 22.25ZM22 15.25L17.4167 15.25L17.4167 23M17.4167 18.75L21.2337 18.75");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="ss_p3v_zw"/></g>`,
		"fallback": "keyline-icons:file-pdf-sharp",
	});
}

export default Component;
