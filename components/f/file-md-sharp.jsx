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

.o6ryzw46t {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.75 23L5.75 15.25L8.25 19.59L10.75 15.25L10.75 23M14.25 15.25L16.25 15.25C17.3546 15.25 18.25 16.1454 18.25 17.25L18.25 20.25C18.25 21.3546 17.3546 22.25 16.25 22.25L14.25 22.25Z");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="o6ryzw46t"/></g>`,
		"fallback": "keyline-icons:file-md-sharp",
	});
}

export default Component;
