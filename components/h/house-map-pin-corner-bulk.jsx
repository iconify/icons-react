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
		"content": `<style>.afgxzdbuv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.543 22H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l5.973 5.226a1 1 0 0 1-.984 1.698a6 6 0 0 0-6.247 1.471a5.9 5.9 0 0 0-1.23 1.824c-.994 2.253-.377 4.841.899 6.845A.999.999 0 0 1 11.543 22");
}

.cuyn6tgcc {
  fill: currentColor;
}

.znwteqb7e {
  d: path("M15.184 20.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m2.523-5.484a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="afgxzdbuv"/><path class="znwteqb7e"/></g>`,
		"fallback": "coolicons:house-map-pin-corner-bulk",
	});
}

export default Component;
