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

.h5r7iy7nz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 6a4 4 0 0 1 4 4v2.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V20H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5l2 2Z");
}

.p18j9bc9g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5l2 2h5a4 4 0 0 1 4 4v2m-5 4l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="h5r7iy7nz"/><path class="p18j9bc9g"/></g>`,
		"fallback": "coolicons:folder-close-corner-duotone-round",
	});
}

export default Component;
