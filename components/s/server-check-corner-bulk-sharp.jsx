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

.htvmx4zec {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m8.53 18H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.355a1 1 0 0 1 1 1v1a1 1 0 0 1-.342.753a2.96 2.96 0 0 0-.978 1.759a3 3 0 0 0 .361 1.989A1 1 0 0 1 11.53 21");
}

.q3vjpvb8x {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m10 10.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414ZM7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="htvmx4zec"/><path class="q3vjpvb8x"/></g>`,
		"fallback": "coolicons:server-check-corner-bulk-sharp",
	});
}

export default Component;
