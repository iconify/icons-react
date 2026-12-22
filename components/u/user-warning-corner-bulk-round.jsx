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

.rima-ioto {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m10 15H3a1 1 0 0 1-1-1a7 7 0 0 1 .362-2.223a7 7 0 0 1 10.933-3.306a7 7 0 0 1 1.536 1.648c.11.165.169.358.169.556V21a1 1 0 0 1-1 1");
}

.zalseupkc {
  d: path("M2 21a7 7 0 0 1 12.001-4.898a1 1 0 0 1-.341 1.628a1 1 0 0 1-1.087-.228a4.99 4.99 0 0 0-5.519-1.11A4.995 4.995 0 0 0 4 21a1 1 0 0 1-2 0m17-6v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="rima-ioto"/><path class="zalseupkc"/></g>`,
		"fallback": "coolicons:user-warning-corner-bulk-round",
	});
}

export default Component;
