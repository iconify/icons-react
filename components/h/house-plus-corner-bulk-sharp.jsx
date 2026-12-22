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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dwmi9cfoi {
  d: path("M19 17h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}

.o7h5nt0nh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l8 7a1 1 0 0 1-.306 1.689l-2.931 1.105q-.06.022-.121.037a2.95 2.95 0 0 0-1.434.805a2.95 2.95 0 0 0-.795 1.44a1 1 0 0 1-.749.749a3.007 3.007 0 0 0-1.311 5.181A1.002 1.002 0 0 1 12.347 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}
</style><g class="cuyn6tgcc"><path class="o7h5nt0nh"/><path class="dwmi9cfoi"/></g>`,
		"fallback": "coolicons:house-plus-corner-bulk-sharp",
	});
}

export default Component;
