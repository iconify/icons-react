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

.j0i_fcbko {
  d: path("M15 3v1h1a1 1 0 0 1 0 2h-1v1a1 1 0 0 1-2 0V6h-1a1 1 0 0 1 0-2h1V3a1 1 0 0 1 2 0M4 7v3h13a5 5 0 0 1 5 5v6a1 1 0 0 1-2 0v-6a3 3 0 0 0-3-3H8v6a1 1 0 0 1-2 0v-6H4v9a1 1 0 0 1-2 0V7a1 1 0 0 1 2 0");
}

.sydhnjqus {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 10a5 5 0 0 1 5 5v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="sydhnjqus"/><path class="j0i_fcbko"/></g>`,
		"fallback": "coolicons:hospital-bed-bulk-round",
	});
}

export default Component;
