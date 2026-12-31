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
		"content": `<style>.ab_g-fbox {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2Zm3.863 11.451a1 1 0 0 1-.263.949l-.737.737a1.005 1.005 0 0 1-1.54-.152L12 15l-3 2v2.586a1 1 0 0 1-.293.707L8.5 20.5a.58.58 0 0 1-.892-.088L6 18l-2.412-1.608A.58.58 0 0 1 3.5 15.5l.207-.207A1 1 0 0 1 4.414 15H7l2-3l-4.985-3.323a1 1 0 0 1-.152-1.54L4.6 6.4a1 1 0 0 1 .949-.263l2.118.53l9.666 9.666Z");
}

.ft5dv1b6b {
  fill: none;
}

.z1o82na7y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2m.333 6.333l.53 2.118a1 1 0 0 1-.263.95l-.737.736a1 1 0 0 1-1.54-.152L12 15l-3 2v2.586a1 1 0 0 1-.293.707L8.5 20.5a.58.58 0 0 1-.892-.088L6 18l-2.412-1.608A.58.58 0 0 1 3.5 15.5l.207-.207A1 1 0 0 1 4.414 15H7l2-3l-4.985-3.323a1 1 0 0 1-.152-1.54L4.6 6.4a1 1 0 0 1 .95-.263l2.117.53M3 2l19 19");
}
</style><g class="ft5dv1b6b"><path class="ab_g-fbox"/><path class="z1o82na7y"/></g>`,
		"fallback": "coolicons:plane-off-duotone",
	});
}

export default Component;
