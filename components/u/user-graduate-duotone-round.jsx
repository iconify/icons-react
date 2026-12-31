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

.h1i437jav {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 7.5V9a4 4 0 0 1-8 0V7.5L4 6l7.298-2.737a2 2 0 0 1 1.404 0L20 6Zm-3.301 1.238a2 2 0 0 1-1.398 0L12 9ZM20 21H4c0-2.209 3.582-4 8-4s8 1.791 8 4");
}

.hb52due7d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 8v1a4 4 0 1 0 8 0V8M4 21c0-2.21 3.582-4 8-4s8 1.79 8 4m0-15l-7.298 2.737a2 2 0 0 1-1.404 0L4 6l7.298-2.737a2 2 0 0 1 1.404 0zm0 0v5");
}
</style><g class="ft5dv1b6b"><path class="h1i437jav"/><path class="hb52due7d"/></g>`,
		"fallback": "coolicons:user-graduate-duotone-round",
	});
}

export default Component;
