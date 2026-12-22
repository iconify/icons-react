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
		"content": `<style>.b-yja8bmt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m11.316 10.051l9 3a1 1 0 0 1 .131 1.843l-3.702 1.851l-1.851 3.702a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265");
}

.cuyn6tgcc {
  fill: currentColor;
}

.exltxbcnq {
  d: path("M10 3a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0ZM4.293 5.707a.999.999 0 1 1 1.414-1.414l2 2a.999.999 0 1 1-1.414 1.414Zm12-1.414a.999.999 0 1 1 1.414 1.414l-2 2a.999.999 0 1 1-1.414-1.414ZM3 12a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2Zm2.707 5.707a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414Z");
}
</style><g class="cuyn6tgcc"><path class="b-yja8bmt"/><path class="exltxbcnq"/></g>`,
		"fallback": "coolicons:cursor-click-bulk-sharp",
	});
}

export default Component;
