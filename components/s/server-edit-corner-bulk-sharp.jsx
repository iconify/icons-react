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

.fus5ky__o {
  d: path("M8 7a1 1 0 1 1-2 0a1 1 0 0 1 2 0m5.293 10.293l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707M8 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0");
}

.vu6yfh5zj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m8.875 12.875A3 3 0 0 0 11 18v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.336a1.002 1.002 0 0 1 .707 1.707Z");
}
</style><g class="cuyn6tgcc"><path class="vu6yfh5zj"/><path class="fus5ky__o"/></g>`,
		"fallback": "coolicons:server-edit-corner-bulk-sharp",
	});
}

export default Component;
