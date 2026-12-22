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
		"content": `<style>.e-lqsdnmt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.063 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2.064M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.ft5dv1b6b {
  fill: none;
}

.gc0d5zbtk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 16V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2.247A8.01 8.01 0 0 0 10.247 20H8a4 4 0 0 1-4-4");
}
</style><g class="ft5dv1b6b"><path class="gc0d5zbtk"/><path class="e-lqsdnmt"/></g>`,
		"fallback": "coolicons:note-clock-corner-duotone-round",
	});
}

export default Component;
