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

.qdo8-cc0a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 7h-4V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1Zm-7 7h10v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z");
}

.x-h4m3cin {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 7V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3c0 2 3 3 3 6v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-6c0-3 3-4 3-6m0 0h4m-7 7h10");
}
</style><g class="ft5dv1b6b"><path class="qdo8-cc0a"/><path class="x-h4m3cin"/></g>`,
		"fallback": "coolicons:bottle-duotone",
	});
}

export default Component;
