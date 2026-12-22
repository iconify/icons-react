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
		"content": `<style>.byvdq8bjs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.712-5.354M18 15c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.ft5dv1b6b {
  fill: none;
}

.pu7x1tmdv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8m3.336 18H3a6 6 0 0 1 8.747-5.336A4 4 0 0 0 11 18v.011a4 4 0 0 0 1.168 2.821ZM21 18c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}
</style><g class="ft5dv1b6b"><path class="pu7x1tmdv"/><path class="byvdq8bjs"/></g>`,
		"fallback": "coolicons:user-sparkle-corner-duotone-sharp",
	});
}

export default Component;
