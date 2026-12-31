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

.hj6v4yb0m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0M3 8h8m-7 4h6M4 8v4m3-4v4m3-4v4m6-4V6h1v2m-1 0h1m-5-4h1m7 0h1M5 18a2 2 0 0 1-2-2v-3a1 1 0 0 1 1-1h10V9a1 1 0 0 1 1-1h2.764a2 2 0 0 1 1.789 1.106l1.236 2.472a2 2 0 0 1 .211.894V16a2 2 0 0 1-2 2M9 18h6m-1-6h6");
}

.q9l4l2qut {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 12V9a1 1 0 0 1 1-1h2.764a2 2 0 0 1 1.789 1.106l1.236 2.472c.139.277.211.584.211.894V16a2 2 0 0 1-2 2a2 2 0 1 0-4 0H9a2 2 0 1 0-4 0a2 2 0 0 1-2-2v-3a1 1 0 0 1 1-1Zm-9 6h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0m10 0h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0");
}
</style><g class="ft5dv1b6b"><path class="q9l4l2qut"/><path class="hj6v4yb0m"/></g>`,
		"fallback": "coolicons:fire-truck-duotone-round",
	});
}

export default Component;
