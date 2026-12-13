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

.x4a8fdc5r {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.3333 15.25L2.75 15.25L2.75 22.25L7.3333 22.25M2.75 18.75L6.5669 18.75M9.9857 15.0725L14.0133 22.4275M14.0133 15.0725L9.9857 22.4275M22 15.25L17.4167 15.25L17.4167 22.25L22 22.25M17.4167 18.75L21.2337 18.75");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="x4a8fdc5r"/></g>`,
		"fallback": "keyline-icons:file-exe-sharp-fill",
	});
}

export default Component;
