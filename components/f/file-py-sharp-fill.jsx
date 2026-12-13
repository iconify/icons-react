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

.o1tbk-1dv {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.7475 23L5.7475 15.25L8.2175 15.25C9.3386 15.25 10.2475 16.1589 10.2475 17.28C10.2475 18.4011 9.3386 19.31 8.2175 19.31L5.7475 19.31M13.6234 15.0569L15.9975 18.75L18.3716 15.0569M15.9975 18.75L15.9975 23");
}

.r7lsjobzv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1ZM14 8L18.5858 8L14 3.4142L14 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="o1tbk-1dv"/></g>`,
		"fallback": "keyline-icons:file-py-sharp-fill",
	});
}

export default Component;
