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

.dbbxtubee {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 5a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm11 0a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3Z");
}

.i5z67fvmb {
  d: path("M3 5a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm11 0a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3ZM5 5v14a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V5a.997.997 0 0 0-1-1H6a.997.997 0 0 0-1 1m11 0v14a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-1a.997.997 0 0 0-1 1");
}
</style><g class="cuyn6tgcc"><path class="dbbxtubee"/><path class="i5z67fvmb"/></g>`,
		"fallback": "coolicons:pause-bulk-round",
	});
}

export default Component;
