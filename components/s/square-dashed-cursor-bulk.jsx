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

.n2xm1abev {
  d: path("M5 2h1a1 1 0 0 1 0 2H5a.997.997 0 0 0-1 1v1a1 1 0 0 1-2 0V5a3 3 0 0 1 3-3m9 2h-4a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m8 1v1a1 1 0 0 1-2 0V5a1 1 0 0 0-1-1h-1a1 1 0 0 1 0-2h1a3 3 0 0 1 3 3M4 10v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0m7.316.051l9 3a1 1 0 0 1 .131 1.843l-3.702 1.851l-1.851 3.702a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265m2.869 7.342l.921-1.84a1 1 0 0 1 .447-.447l1.84-.921l-4.812-1.604ZM2 19v-1a1 1 0 0 1 2 0v1a1 1 0 0 0 1 1h1a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3");
}
</style><g class="cuyn6tgcc"><path class="b-yja8bmt"/><path class="n2xm1abev"/></g>`,
		"fallback": "coolicons:square-dashed-cursor-bulk",
	});
}

export default Component;
