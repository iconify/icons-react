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

.dw3j0w-rb {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m11.199 7.402a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598M7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2m8.99 4.144A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}

.ynmwmzb4h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m6 13v4a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h5.53a1 1 0 0 1 .867 1.499A2.95 2.95 0 0 0 12 16");
}
</style><g class="cuyn6tgcc"><path class="ynmwmzb4h"/><path class="dw3j0w-rb"/></g>`,
		"fallback": "coolicons:server-sync-corner-bulk-round",
	});
}

export default Component;
