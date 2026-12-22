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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.j1wfz9bzf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 11.5v5a1.503 1.503 0 0 1-1.5 1.5H19a1 1 0 0 1-1-1a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1h-2.382a1 1 0 0 1-.894-.553l-1.448-2.894A1 1 0 0 0 7.382 16H7a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l2.414-2.414A1 1 0 0 1 9.414 8h2.968c.379 0 .725.214.894.553l1.448 2.894a1 1 0 0 0 .894.553H17a1 1 0 0 0 1-1a1 1 0 0 1 1-1h.5a1.503 1.503 0 0 1 1.5 1.5");
}

.o1wtbcczm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 14v2.5a1.5 1.5 0 0 1-1.5 1.5H19a1 1 0 0 1-1-1a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1h-2.382a1 1 0 0 1-.894-.553l-1.448-2.894A1 1 0 0 0 7.382 16H7a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l2.414-2.414A1 1 0 0 1 9.414 8h2.968a1 1 0 0 1 .894.553l1.448 2.894a1 1 0 0 0 .894.553H17a1 1 0 0 0 1-1a1 1 0 0 1 1-1h.5a1.5 1.5 0 0 1 1.5 1.5zM9 4h4m-2 0v4m-8 3v4m0-2h3");
}
</style><g class="ft5dv1b6b"><path class="j1wfz9bzf"/><path class="o1wtbcczm"/></g>`,
		"fallback": "coolicons:engine-duotone-round",
	});
}

export default Component;
