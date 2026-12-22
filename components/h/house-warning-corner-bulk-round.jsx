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

.nw-kzcccn {
  d: path("M19 18a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.plm0mjihx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a5 5 0 0 1 1.182 1.532c.292.582.466 1.217.511 1.867a.999.999 0 0 1-1.495.939A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15v6a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="plm0mjihx"/><path class="nw-kzcccn"/></g>`,
		"fallback": "coolicons:house-warning-corner-bulk-round",
	});
}

export default Component;
