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
		"content": `<style>.kq9jceikc {
  d: path("M10.147 3.183a4.24 4.24 0 0 1 3.706 0m3.01 2.68l1.273 1.273m2.68 3.01a4.24 4.24 0 0 1 0 3.707m-2.68 3.01l-1.272 1.273m-3.01 2.68a4.24 4.24 0 0 1-3.707 0m-3.01-2.68l-1.273-1.272m-2.68-3.01a4.24 4.24 0 0 1 0-3.707m2.68-3.01l1.272-1.273");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tocao8blo {
  stroke-opacity: 0.4;
  d: path("m10 10l4 4m0-4l-4 4");
}
</style><g class="nrj6p8qat"><path class="tocao8blo"/><path class="kq9jceikc"/></g>`,
		"fallback": "coolicons:diamond-dashed-close-duocolor-round",
	});
}

export default Component;
