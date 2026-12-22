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
		"content": `<style>.fp84-fbka {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0M4 9l6-6M7 3l6 6m-8 9a2 2 0 0 1-2-2v-6a1 1 0 0 1 1-1h10l4 4h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2M9 18h6M3 13h15M9 9v4");
}

.ft5dv1b6b {
  fill: none;
}

.ruyskcrbb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 13h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732H9a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732a2 2 0 0 1-2-2v-6a1 1 0 0 1 1-1h10Z");
}
</style><g class="ft5dv1b6b"><path class="ruyskcrbb"/><path class="fp84-fbka"/></g>`,
		"fallback": "coolicons:car-roof-tent-duotone-round",
	});
}

export default Component;
