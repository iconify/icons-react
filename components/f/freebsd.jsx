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
		"content": `<style>.vg3c3rblm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.365 6.088c1.99 1.99-3.54 10.8-4.48 11.7c-.934.934-3.31.074-5.31-1.92c-1.99-1.99-2.85-4.37-1.92-5.31c.941-.94 9.71-6.47 11.7-4.47m-27.2 2.63c-3.04-1.73-8.18-4.17-9.57-2.79c-1.4 1.4 1.4 6.35 3.15 9.4m24.2-6.79c-2.5-1.3-5.52-2.26-8.54-2.26c-10 0-18.1 8.11-18.1 18.1c0 10 8.11 18.1 18.1 18.1c10 0 18.1-8.11 18.1-18.1c0-3.23-1.14-6.9-2.62-9.53");
}
</style><path class="vg3c3rblm"/>`,
		"fallback": "arcticons:freebsd",
	});
}

export default Component;
