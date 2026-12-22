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

.nw-ukpaxe {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l3-3a3.83 3.83 0 0 1 5.414 0l2 2q.023.022.047.041a.999.999 0 1 1-1.204 1.596a2.4 2.4 0 0 1-.257-.223l-2-2a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414m15 6.414l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}

.vumtgcckx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v5.336a1.002 1.002 0 0 1-1.707.707l-.168-.168A3 3 0 0 0 18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="vumtgcckx"/><path class="nw-ukpaxe"/></g>`,
		"fallback": "coolicons:image-download-corner-bulk-round",
	});
}

export default Component;
