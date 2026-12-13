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

.r7lsjobzv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1ZM14 8L18.5858 8L14 3.4142L14 8Z");
  stroke: none;
}

.xukfidbyd {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2 15.25L7.3333 15.25M4.6666 15.25L4.6666 23M9.3329 15.25L14.6661 15.25M11.9995 15.25L11.9995 23M22 15.25L17.4167 15.25L17.4167 23M17.4167 18.75L21.2337 18.75");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="xukfidbyd"/></g>`,
		"fallback": "keyline-icons:file-ttf-sharp-fill",
	});
}

export default Component;
