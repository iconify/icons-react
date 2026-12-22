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
		"content": `<style>.qs6zt3bmi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 10a7 7 0 1 0 14 0a7 7 0 0 0-14 0m12 5l6 6M7 12l1.293-1.293a1 1 0 0 1 1.414 0l.586.586a.72.72 0 0 0 1.154-.187L13 8");
}
</style><path class="qs6zt3bmi"/>`,
		"fallback": "coolicons:search-chart-round",
	});
}

export default Component;
