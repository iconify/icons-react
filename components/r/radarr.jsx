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
		"content": `<style>.oyrlk7oez {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.501 31.503V16.495L29.5 24zM7.347 11.6c-.342-5.706 3.248-7.779 8.018-4.629m21.476 12.4c5.114 2.556 5.114 6.701 0 9.258m-2.598 1.5L15.365 41.028m-8.019-7.63V11.6m8.018-4.63l21.476 12.4M15.364 41.029c-4.77 3.15-8.36 1.077-8.018-4.63");
}
</style><path class="oyrlk7oez"/>`,
		"fallback": "arcticons:radarr",
	});
}

export default Component;
