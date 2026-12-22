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
		"content": `<style>.b40fh9b5p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8m5 15l4-4l3 3l-4 4h-3Zm-4 3H3a6.002 6.002 0 0 1 7.71-5.753l-.275.928A4 4 0 0 0 10 18Z");
}

.ft5dv1b6b {
  fill: none;
}

.q5dxp1b3r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 7.71-5.753M14 21v-3l4-4l3 3l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="b40fh9b5p"/><path class="q5dxp1b3r"/></g>`,
		"fallback": "coolicons:user-edit-corner-duotone-sharp",
	});
}

export default Component;
