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

.ulus4zbmp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 15.28V14a9 9 0 0 1 9-9a9 9 0 0 1 9 9v1.28l.814 1.139A1 1 0 0 1 22 17v1a3.01 3.01 0 0 1-3 3a3 3 0 0 1-1.59-.452a10.2 10.2 0 0 0-2.595-1.153A10.2 10.2 0 0 0 12 19a10.2 10.2 0 0 0-5.411 1.549A3 3 0 0 1 5 21a3.01 3.01 0 0 1-3-3v-1a1 1 0 0 1 .186-.581Z");
}

.xpfoobb4b {
  d: path("M13 6a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0Zm9 10.73V18a3.01 3.01 0 0 1-3 3a3 3 0 0 1-1.59-.452a10.2 10.2 0 0 0-2.595-1.153A10.2 10.2 0 0 0 12 19a10.2 10.2 0 0 0-5.411 1.549A3 3 0 0 1 5 21a3.01 3.01 0 0 1-3-3v-1.27c0-1.071.576-2.096 1.524-2.61l.005-.002a18 18 0 0 1 16.942 0c.95.514 1.529 1.537 1.529 2.612m-18 0V18c0 .363.197.698.515.874a1 1 0 0 0 1.016-.023A12.2 12.2 0 0 1 12 17a12.2 12.2 0 0 1 6.47 1.852A1.002 1.002 0 0 0 20 18v-1.27c0-.333-.171-.685-.471-.848a16 16 0 0 0-15.055-.001c-.301.164-.474.513-.474.849");
}
</style><g class="cuyn6tgcc"><path class="ulus4zbmp"/><path class="xpfoobb4b"/></g>`,
		"fallback": "coolicons:cap-bulk-round",
	});
}

export default Component;
