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

.od_728bgu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.095 21H6a2 2 0 0 1-2-2v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l5.848 5.117l-.652.745a6.004 6.004 0 0 0-6.367 4.639a1 1 0 0 1-.17.369A5 5 0 0 0 11 18v2c-.002.335.03.672.095 1");
}

.roydx15_v {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l5.848 5.117M15 18a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Zm1-1v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="od_728bgu"/><path class="roydx15_v"/></g>`,
		"fallback": "coolicons:house-lock-corner-duotone",
	});
}

export default Component;
