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

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}

.ywp_x-bdx {
  d: path("M14 11h1V9a1 1 0 0 1 2 0v5a4 4 0 0 1-4 4h-3a1 1 0 0 1-.707-.293l-3-3a.999.999 0 1 1 1.414-1.414L9 14.586V8a1 1 0 0 1 2 0v3h1V7a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="ywp_x-bdx"/></g>`,
		"fallback": "coolicons:circle-hand-bulk-round",
	});
}

export default Component;
