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

.oe0lsblsf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.543 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499q.339.297.62.649a1.001 1.001 0 0 1-1.085 1.577a6.01 6.01 0 0 0-7.341 3.34c-.481 1.091-.59 2.277-.412 3.45c.185 1.212.654 2.363 1.311 3.395A.999.999 0 0 1 11.543 22");
}

.znwteqb7e {
  d: path("M15.184 20.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m2.523-5.484a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="oe0lsblsf"/><path class="znwteqb7e"/></g>`,
		"fallback": "coolicons:house-map-pin-corner-bulk-round",
	});
}

export default Component;
