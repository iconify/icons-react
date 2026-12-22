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

.heeua1b-r {
  d: path("m7.708 6.293l2.26 2.261a4.01 4.01 0 0 1 4.064 0l2.26-2.261a3 3 0 1 1 1.415 1.415l-2.261 2.26a4.01 4.01 0 0 1 0 4.064l2.261 2.26a3 3 0 1 1-1.415 1.415l-2.26-2.261a4.01 4.01 0 0 1-4.064 0l-2.26 2.261a3 3 0 1 1-1.415-1.415l2.261-2.26a4.01 4.01 0 0 1 0-4.064l-2.261-2.26a3 3 0 1 1 1.415-1.415M4 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0m14 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m-7.432 5.603a2.003 2.003 0 0 0 .035 2.829a2.003 2.003 0 0 0 2.829-.035a2.003 2.003 0 0 0-.035-2.829a2.003 2.003 0 0 0-2.829.035M4 19a1 1 0 1 0 2 0a1 1 0 0 0-2 0m14 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.w73qgtb4y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m14 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-8 7a4 4 0 1 1 8 0a4 4 0 0 1-8 0m-6 7a3 3 0 1 1 6 0a3 3 0 0 1-6 0m14 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}
</style><g class="cuyn6tgcc"><path class="w73qgtb4y"/><path class="heeua1b-r"/></g>`,
		"fallback": "coolicons:network-hub-bulk-round",
	});
}

export default Component;
