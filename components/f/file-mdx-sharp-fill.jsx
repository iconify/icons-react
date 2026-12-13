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

.y5-_cm65l {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 23L1.75 15.25L4.3455 19.59L6.9411 15.25L6.9411 23M10.4399 15.25L12.5164 15.25C13.6632 15.25 14.5928 16.1799 14.5928 17.3269L14.5928 20.1731C14.5928 21.3201 13.6632 22.25 12.5164 22.25L10.4399 22.25ZM17.9822 15.0646L22.355 22.4354M22.355 15.0646L17.9822 22.4354");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="y5-_cm65l"/></g>`,
		"fallback": "keyline-icons:file-mdx-sharp-fill",
	});
}

export default Component;
