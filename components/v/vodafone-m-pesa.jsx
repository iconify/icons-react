import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lu_4h3y1b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 13V9.5c0-2.216-1.784-4-4-4h-29c-2.216 0-4 1.784-4 4v21H26a3.25 3.25 0 0 0 0-6.5h-4a3.25 3.25 0 0 1 0-6.5h20.5v21c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4V35");
}
</style><path class="lu_4h3y1b"/>`,
		"fallback": "arcticons:vodafone-m-pesa",
	});
}

export default Component;
