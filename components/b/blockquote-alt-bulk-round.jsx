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

.qe97ahh8c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 9V7a3 3 0 0 1 3-3a1 1 0 0 1 0 2a.997.997 0 0 0-1 1v1a2 2 0 1 1-2 2Zm6 0V7a3 3 0 0 1 3-3a1 1 0 0 1 0 2a.997.997 0 0 0-1 1v1a2 2 0 1 1-2 2Z");
}

.sfrkfbc8x {
  d: path("M21 6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="qe97ahh8c"/><path class="sfrkfbc8x"/></g>`,
		"fallback": "coolicons:blockquote-alt-bulk-round",
	});
}

export default Component;
