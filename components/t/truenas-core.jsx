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
		"content": `<style>.upq0txbad {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 29v-8l17 9.815m0 8v-8M5.5 29l17 9.815M42.5 29v-8l-17 9.815m0 8v-8M42.5 29l-17 9.815m15.428-20.722l-6.928 4l-8.5-4.907m0-8.001v8m15.428.908L25.5 9.186M7.232 18l6.928 4l8.34-4.815m0-8v8M7.232 18L22.5 9.185M24 20.247L30.5 24M24 20.247L17.5 24m6.5 3.753L30.5 24M24 27.753L17.5 24");
}
</style><path class="upq0txbad"/>`,
		"fallback": "arcticons:truenas-core",
	});
}

export default Component;
