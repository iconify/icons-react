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

.w92s__bjf {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m8 6a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm8 4a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.xkq1oelzb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4h14a3 3 0 0 1 3 3v5.347a1 1 0 0 1-1.749.662A3.002 3.002 0 0 0 15 15v4a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="xkq1oelzb"/><path class="w92s__bjf"/></g>`,
		"fallback": "coolicons:credit-card-warning-corner-bulk",
	});
}

export default Component;
