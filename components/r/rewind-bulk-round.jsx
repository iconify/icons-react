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

.dmm7d0hvo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.457 6.428A2.998 2.998 0 0 1 13 9v.101l4.457-2.673A2.998 2.998 0 0 1 22 9v6a3 3 0 0 1-4.543 2.572L13 14.899V15a3 3 0 0 1-4.543 2.572l-5-3a2.998 2.998 0 0 1 0-5.144Z");
}

.gc9prkqif {
  d: path("M8.457 6.428A2.998 2.998 0 0 1 13 9v.101l4.457-2.673A2.998 2.998 0 0 1 22 9v6a3 3 0 0 1-4.543 2.572L13 14.899V15a3 3 0 0 1-4.543 2.572l-5-3a2.998 2.998 0 0 1 0-5.144ZM11 9a1 1 0 0 0-1.514-.857l-5 3a.997.997 0 0 0 0 1.714l5 3A.997.997 0 0 0 11 15Zm2.486 3.857l5 3A.997.997 0 0 0 20 15V9a1 1 0 0 0-1.514-.857l-5 3a.997.997 0 0 0 0 1.714");
}
</style><g class="cuyn6tgcc"><path class="dmm7d0hvo"/><path class="gc9prkqif"/></g>`,
		"fallback": "coolicons:rewind-bulk-round",
	});
}

export default Component;
