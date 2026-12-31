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
		"content": `<style>.lmxlbqbeq {
  stroke-opacity: 0.4;
  d: path("m3 2l19 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.twtjuze5s {
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2m.333 6.333l.53 2.118a1 1 0 0 1-.263.95l-.737.736a1 1 0 0 1-1.54-.152L12 15l-3 2v2.586a1 1 0 0 1-.293.707L8.5 20.5a.58.58 0 0 1-.892-.088L6 18l-2.412-1.608A.58.58 0 0 1 3.5 15.5l.207-.207A1 1 0 0 1 4.414 15H7l2-3l-4.985-3.323a1 1 0 0 1-.152-1.54L4.6 6.4a1 1 0 0 1 .95-.263l2.117.53");
}
</style><g class="nrj6p8qat"><path class="lmxlbqbeq"/><path class="twtjuze5s"/></g>`,
		"fallback": "coolicons:plane-off-duocolor",
	});
}

export default Component;
