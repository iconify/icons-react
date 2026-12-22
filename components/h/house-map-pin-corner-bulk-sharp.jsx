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

.up5esh2wd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.658 2.247l7.29 6.378a1 1 0 0 1-.984 1.698a6 6 0 0 0-6.247 1.471a5.9 5.9 0 0 0-1.23 1.824c-.994 2.253-.377 4.841.899 6.845A.999.999 0 0 1 11.543 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.317 0");
}

.znwteqb7e {
  d: path("M15.184 20.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m2.523-5.484a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="up5esh2wd"/><path class="znwteqb7e"/></g>`,
		"fallback": "coolicons:house-map-pin-corner-bulk-sharp",
	});
}

export default Component;
