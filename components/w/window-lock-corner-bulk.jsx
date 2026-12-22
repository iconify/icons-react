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

.ex_hj7avw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 3h14a3 3 0 0 1 3 3v4.797a1 1 0 0 1-1.499.866A4.95 4.95 0 0 0 18.237 11a4.94 4.94 0 0 0-2.316.447a4.95 4.95 0 0 0-1.855 1.457a4.94 4.94 0 0 0-.981 2.144c-.031.16-.101.31-.203.437A4.02 4.02 0 0 0 12 18v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3");
}

.kt3-cs79m {
  d: path("M21 7a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-6 9a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm4 0a1 1 0 0 0-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="ex_hj7avw"/><path class="kt3-cs79m"/></g>`,
		"fallback": "coolicons:window-lock-corner-bulk",
	});
}

export default Component;
