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
		"content": `<style>.cjxs-8b7m {
  d: path("M7 17a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4-6v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0m4 6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4-6v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0m2 9a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.s8t7gwbbb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 8H5a1.424 1.424 0 0 1-.579-2.726l5.548-2.466a5 5 0 0 1 4.062 0l5.548 2.466A1.424 1.424 0 0 1 19 8");
}
</style><g class="cuyn6tgcc"><path class="s8t7gwbbb"/><path class="cjxs-8b7m"/></g>`,
		"fallback": "coolicons:bank-bulk-round",
	});
}

export default Component;
