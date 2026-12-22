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

.cz8jr8-xu {
  d: path("M3 11a3 3 0 0 1 3-3h4a.997.997 0 0 0 1-1V6c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a1.36 1.36 0 0 1-1.186.382C11.572 19.928 11 18.898 11 18v-1a.997.997 0 0 0-1-1H6a3 3 0 0 1-3-3Zm2 2a.997.997 0 0 0 1 1h4a3 3 0 0 1 3 3v.586l5.293-5.293a.414.414 0 0 0 0-.586L13 6.414V7a3 3 0 0 1-3 3H6a.997.997 0 0 0-1 1Z");
}

.e18ld6mmd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 13v-2a3 3 0 0 1 3-3h4a.997.997 0 0 0 1-1V6c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a1.36 1.36 0 0 1-1.186.382C11.572 19.928 11 18.898 11 18v-1a.997.997 0 0 0-1-1H6a3 3 0 0 1-3-3");
}
</style><g class="cuyn6tgcc"><path class="e18ld6mmd"/><path class="cz8jr8-xu"/></g>`,
		"fallback": "coolicons:arrow-big-right-bulk-round",
	});
}

export default Component;
