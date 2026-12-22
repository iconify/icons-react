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

.ihfdc-b7v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 3h10a5 5 0 0 1 5 5v2a1 1 0 0 1-1 1a3 3 0 0 0-.401.022l-3.269.401a6.64 6.64 0 0 0-3.025 1.096l-.094.064h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008l-.036.053A3 3 0 0 0 12 16v4a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5");
}

.m3ui64rsd {
  d: path("M3 7h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m15.199 8.402a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598m-2.209 6.742A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><g class="cuyn6tgcc"><path class="ihfdc-b7v"/><path class="m3ui64rsd"/></g>`,
		"fallback": "coolicons:window-sync-corner-bulk-round",
	});
}

export default Component;
