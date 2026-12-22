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

.mdsdu5udm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 8h12a3 3 0 0 1 3 3v.529a1.002 1.002 0 0 1-1.5.866A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15v6a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3");
}

.yka26actg {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m2 8v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="mdsdu5udm"/><path class="yka26actg"/></g>`,
		"fallback": "coolicons:lock-warning-corner-bulk",
	});
}

export default Component;
