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
		"content": `<style>.cqszk6bba {
  d: path("M3 2h3a1 1 0 0 1 0 2H4v2a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1m9 0h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m1 9h7V4h-7Zm-3 8a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H5a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1Zm11 3h-3a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v3a1 1 0 0 1-1 1");
}

.cuyn6tgcc {
  fill: currentColor;
}

.jfbhkwbgc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="jfbhkwbgc"/><path class="cqszk6bba"/></g>`,
		"fallback": "coolicons:square-dashed-square-top-right-arrow-up-right-bulk-sharp",
	});
}

export default Component;
