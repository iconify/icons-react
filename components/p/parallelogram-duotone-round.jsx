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
		"content": `<style>.a5p8ibcwe {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.348 19.434A2 2 0 0 1 15.396 21H5a1.604 1.604 0 0 1-1.566-1.952L6.652 4.566A2 2 0 0 1 8.604 3H19a1.604 1.604 0 0 1 1.566 1.952Z");
}

.ft5dv1b6b {
  fill: none;
}

.t_kl936ru {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m19 12l-1.652 7.434A2 2 0 0 1 15.396 21H5a1.604 1.604 0 0 1-1.566-1.952L6.652 4.566A2 2 0 0 1 8.604 3H19c1.026 0 1.789.95 1.566 1.952z");
}
</style><g class="ft5dv1b6b"><path class="a5p8ibcwe"/><path class="t_kl936ru"/></g>`,
		"fallback": "coolicons:parallelogram-duotone-round",
	});
}

export default Component;
