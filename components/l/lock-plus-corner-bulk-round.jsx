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

.ihkd366tv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 8h8a5 5 0 0 1 4.556 2.937a1 1 0 0 1-1.322 1.323a3 3 0 0 0-1.29-.265a3 3 0 0 0-2.872 2.328a1 1 0 0 1-.749.749a3.007 3.007 0 0 0-1.311 5.181A1.002 1.002 0 0 1 12.347 22H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}

.v0myoabtg {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m2 8v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="ihkd366tv"/><path class="v0myoabtg"/></g>`,
		"fallback": "coolicons:lock-plus-corner-bulk-round",
	});
}

export default Component;
