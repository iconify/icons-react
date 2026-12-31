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

.ouxukobya {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m12 8a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm-8-2h4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m12 2a1 1 0 0 0-2 0Z");
}

.rl6xg5_6p {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h14a3 3 0 0 1 3 3v2a2 2 0 0 1-2 2h-2a4.99 4.99 0 0 0-4.915 4.048c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18v1a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="rl6xg5_6p"/><path class="ouxukobya"/></g>`,
		"fallback": "coolicons:credit-card-lock-corner-bulk",
	});
}

export default Component;
