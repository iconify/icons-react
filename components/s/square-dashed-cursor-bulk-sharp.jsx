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

.dois9srjn {
  d: path("M3 2h3a1 1 0 0 1 0 2H4v2a1 1 0 0 1-2 0V3a1 1 0 0 1 1-1m11 2h-4a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m8-1v3a1 1 0 0 1-2 0V4h-2a1 1 0 0 1 0-2h3a1 1 0 0 1 1 1M4 10v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0m7.316.051l9 3a1 1 0 0 1 .131 1.843l-3.702 1.851l-1.851 3.702a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265m2.869 7.342l.921-1.84a1 1 0 0 1 .447-.447l1.84-.921l-4.812-1.604ZM2 21v-3a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="b-yja8bmt"/><path class="dois9srjn"/></g>`,
		"fallback": "coolicons:square-dashed-cursor-bulk-sharp",
	});
}

export default Component;
