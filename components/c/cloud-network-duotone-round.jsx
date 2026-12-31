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

.tlke6qmza {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.667 11a2.667 2.667 0 0 1 0-5.333C10 1.667 16 2.333 16 7a2 2 0 1 1 0 4ZM4 20a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0M5 19a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4m-7-8v8");
}

.z3lg6lbvq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8.667 11a2.668 2.668 0 0 1-2.31-4a2.67 2.67 0 0 1 2.31-1.333C10 1.667 16 2.333 16 7a2 2 0 1 1 0 4ZM4 20a1 1 0 1 1 2 0a1 1 0 0 1-2 0m7 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0m7 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0");
}
</style><g class="ft5dv1b6b"><path class="z3lg6lbvq"/><path class="tlke6qmza"/></g>`,
		"fallback": "coolicons:cloud-network-duotone-round",
	});
}

export default Component;
