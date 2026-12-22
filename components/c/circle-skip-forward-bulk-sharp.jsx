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

.p2xbmtbya {
  d: path("m8.6 8.2l4 3a1 1 0 0 1 0 1.6l-4 3A.999.999 0 0 1 7 15V9a.998.998 0 0 1 1.6-.8M17 15a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0Zm-8-2l1.333-1L9 11Z");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="p2xbmtbya"/></g>`,
		"fallback": "coolicons:circle-skip-forward-bulk-sharp",
	});
}

export default Component;
