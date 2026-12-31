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

.e9ttvzb7q {
  d: path("M21 19a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1v-8h-3a1 1 0 0 1 0-2h3V4a1 1 0 0 1 2 0v15ZM2 18a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-5 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.fceu2obgb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 10V4a1 1 0 0 1 1-1h4c.359 0 .69.192.868.504l4 7A1 1 0 0 1 15 11v7a3 3 0 0 1-5.829 1H7.829A3.001 3.001 0 0 1 2 18v-7a1 1 0 0 1 1-1Zm7.277 0L9.42 5H7v5Zm-8.049 8.636a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m7 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}
</style><g class="cuyn6tgcc"><path class="fceu2obgb"/><path class="e9ttvzb7q"/></g>`,
		"fallback": "coolicons:forklift-bulk-sharp",
	});
}

export default Component;
