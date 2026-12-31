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
		"content": `<style>.cyyl5cc-f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 5c.521-.52 1.237-1 2-1h2c.763 0 1.479.48 2 1l2 2a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.jgpekg2pb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m7 7l2-2c.64-.64 1.36-1 2-1h2c.64 0 1.36.36 2 1l2 2a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4m8 8a3.605 3.605 0 0 1-6 0m2 0H9v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2V9");
}
</style><g class="ft5dv1b6b"><path class="cyyl5cc-f"/><path class="jgpekg2pb"/></g>`,
		"fallback": "coolicons:camera-switch-duotone-round",
	});
}

export default Component;
