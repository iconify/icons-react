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

.nefu4cc6n {
  d: path("M13 3a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm8 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm-6 3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1ZM3 9a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm2 0v2h1V9Zm3 0v2h1V9Zm-4 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m10 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-8 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m10 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.qc696d62e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12a1 1 0 0 1 1-1h10V8a1 1 0 0 1 1-1h5c.379 0 .725.214.894.553l2 4c.07.139.106.292.106.447v6a1 1 0 0 1-1 1h-1.171a3 3 0 0 1-5.658 0H9.829a3 3 0 0 1-5.658 0H3a1 1 0 0 1-1-1Zm17.882 0l-1.5-3H15v3ZM6.228 18.636a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m10 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}
</style><g class="cuyn6tgcc"><path class="qc696d62e"/><path class="nefu4cc6n"/></g>`,
		"fallback": "coolicons:fire-truck-bulk-sharp",
	});
}

export default Component;
