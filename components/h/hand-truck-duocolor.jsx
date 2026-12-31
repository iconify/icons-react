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
		"content": `<style>.k46760boj {
  stroke-opacity: 0.4;
  d: path("m17.086 12.446l2.81-1.054a1 1 0 0 0 .584-1.287l-2.106-5.618a1 1 0 0 0-1.288-.585l-5.618 2.106a1 1 0 0 0-.585 1.288l2.107 5.618a1 1 0 0 0 1.287.585z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r2rdnfs-g {
  d: path("M3 3h.614a2 2 0 0 1 1.873 1.298l4.81 12.83m2.576 1.17l7.49-2.81M9 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="k46760boj"/><path class="r2rdnfs-g"/></g>`,
		"fallback": "coolicons:hand-truck-duocolor",
	});
}

export default Component;
