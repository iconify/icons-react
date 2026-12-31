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

.pejw-lbzp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955c.796-2.159 2.414-3.93 4.687-4.526a6 6 0 0 1 2.196-.165c2.44.261 4.341 1.911 5.234 4.156c.35.88.538 1.817.6 2.761a1 1 0 0 1-.877 1.058l-.771.094a6.64 6.64 0 0 0-3.024 1.096l-.094.064h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008l-.036.053A3 3 0 0 0 12 16v3a1 1 0 0 1-1 1Z");
}

.quo60_rmr {
  d: path("M18.199 15.402a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598m-2.209 6.742A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><g class="cuyn6tgcc"><path class="pejw-lbzp"/><path class="quo60_rmr"/></g>`,
		"fallback": "coolicons:cloud-sync-corner-alt-bulk-round",
	});
}

export default Component;
