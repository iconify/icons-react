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

.rtskpi1ql {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.7186 22.3685L9.7525 15.25L10.7525 15.25L12.7864 22.3685M8.5525 19.45L11.9525 19.45M16.2525 14.5L16.2525 23");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="rtskpi1ql"/></g>`,
		"fallback": "keyline-icons:file-ai-sharp-fill",
	});
}

export default Component;
