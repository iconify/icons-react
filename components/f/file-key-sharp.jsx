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
		"content": `<style>.dqvnmrbxk {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 14.5L2.75 23M6.775 15.0317L2.75 19.59M4.1854 17.8726L6.6794 22.4274M14.6631 15.25L10.0809 15.25L10.0809 22.25L14.6631 22.25M10.0809 18.75L13.897 18.75M17.3156 15.0726L19.3289 18.75L21.3421 15.0726M19.3289 18.75L19.3289 23");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="dqvnmrbxk"/></g>`,
		"fallback": "keyline-icons:file-key-sharp",
	});
}

export default Component;
