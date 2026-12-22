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

.rol1rnvdh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 3h14a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3m7 15v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h7.337a1 1 0 0 1 .943 1.333a5 5 0 0 0-.195.714a1 1 0 0 1-.203.438A4.02 4.02 0 0 0 12 18");
}

.s8oc0ebsg {
  d: path("M8 7a1 1 0 1 1-2 0a1 1 0 0 1 2 0m7 9a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm4 0a1 1 0 0 0-2 0ZM8 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="rol1rnvdh"/><path class="s8oc0ebsg"/></g>`,
		"fallback": "coolicons:server-lock-corner-bulk",
	});
}

export default Component;
