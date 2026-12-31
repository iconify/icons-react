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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.hfj4ubc-c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2Zm4 12l-2 2l-4-6l-3 2v3l-1 1l-2-3l-3-2l1-1h3l2-3l-6-4l2-2l2.667.667l9.666 9.666Z");
}

.yuy0qzike {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2m.333 6.333L18 19l-2 2l-4-6l-3 2v3l-1 1l-2-3l-3-2l1-1h3l2-3l-6-4l2-2l2.667.667M3 2l19 19");
}
</style><g class="ft5dv1b6b"><path class="hfj4ubc-c"/><path class="yuy0qzike"/></g>`,
		"fallback": "coolicons:plane-off-duotone-sharp",
	});
}

export default Component;
