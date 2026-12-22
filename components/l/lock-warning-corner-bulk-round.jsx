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

.e-_kk50iu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 8h8c.96 0 1.903.277 2.71.797a4.97 4.97 0 0 1 1.845 2.14a1 1 0 0 1-1.324 1.321A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15v6a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}

.yka26actg {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m2 8v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="e-_kk50iu"/><path class="yka26actg"/></g>`,
		"fallback": "coolicons:lock-warning-corner-bulk-round",
	});
}

export default Component;
