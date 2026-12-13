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

.xfyg06b7w {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2 15.25L7.3333 15.25M4.6666 15.25L4.6666 23M9.9857 15.0725L14.0133 22.4275M14.0133 15.0725L9.9857 22.4275M16.6667 15.25L22 15.25M19.3334 15.25L19.3334 23");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="xfyg06b7w"/></g>`,
		"fallback": "keyline-icons:file-txt-sharp",
	});
}

export default Component;
