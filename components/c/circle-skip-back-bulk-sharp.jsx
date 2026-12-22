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
		"content": `<style>.co-3ei4rd {
  d: path("M9 9v6a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0m6.4-.8A.999.999 0 0 1 17 9v6a.998.998 0 0 1-1.6.8l-4-3a1 1 0 0 1 0-1.6ZM13.667 12L15 13v-2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="co-3ei4rd"/></g>`,
		"fallback": "coolicons:circle-skip-back-bulk-sharp",
	});
}

export default Component;
