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

.y5-_cm65l {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 23L1.75 15.25L4.3455 19.59L6.9411 15.25L6.9411 23M10.4399 15.25L12.5164 15.25C13.6632 15.25 14.5928 16.1799 14.5928 17.3269L14.5928 20.1731C14.5928 21.3201 13.6632 22.25 12.5164 22.25L10.4399 22.25ZM17.9822 15.0646L22.355 22.4354M22.355 15.0646L17.9822 22.4354");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="y5-_cm65l"/></g>`,
		"fallback": "keyline-icons:file-mdx-sharp",
	});
}

export default Component;
