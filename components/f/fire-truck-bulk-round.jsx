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

.d-qd8ozxp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 11V9a2 2 0 0 1 2-2h2.764a3 3 0 0 1 2.683 1.658l1.236 2.472c.21.417.318.876.317 1.342V16c0 1.32-.866 2.487-2.128 2.872a3 3 0 0 1-5.701.128H9.829a3 3 0 0 1-5.701-.128A3.005 3.005 0 0 1 2 16v-3a2 2 0 0 1 2-2Zm6.882 1l-1.224-2.447A1 1 0 0 0 17.764 9H15v3ZM6.228 18.636a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m10 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}

.nefu4cc6n {
  d: path("M13 3a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm-6 3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1ZM3 9a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm2 0v2h1V9Zm3 0v2h1V9Zm-4 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m10 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-8 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m10 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="d-qd8ozxp"/><path class="nefu4cc6n"/></g>`,
		"fallback": "coolicons:fire-truck-bulk-round",
	});
}

export default Component;
