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
		"content": `<style>.bieb0cbvm {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l3-3a3.83 3.83 0 0 1 5.414 0l2 2q.023.022.047.041a.999.999 0 1 1-1.204 1.596a2.4 2.4 0 0 1-.257-.223l-2-2a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.y-bqkxb3m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v5.347a1 1 0 0 1-1.747.665a2.97 2.97 0 0 0-1.37-.884a3.007 3.007 0 0 0-3.811 2.195a1 1 0 0 1-.749.749a2.95 2.95 0 0 0-1.425.781a2.997 2.997 0 0 0 .114 4.4A1.002 1.002 0 0 1 12.347 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="y-bqkxb3m"/><path class="bieb0cbvm"/></g>`,
		"fallback": "coolicons:image-plus-corner-bulk-round",
	});
}

export default Component;
