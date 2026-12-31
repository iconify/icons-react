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

.fn93rkb4t {
  d: path("M6 12a6 6 0 1 1 12 0a6 6 0 0 1-12 0m2 0a4 4 0 1 0 8 0a4 4 0 0 0-8 0");
}

.qe52-w8tb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1M12 7a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7");
}
</style><g class="cuyn6tgcc"><path class="qe52-w8tb"/><path class="fn93rkb4t"/></g>`,
		"fallback": "coolicons:gradient-radial-bulk-sharp",
	});
}

export default Component;
