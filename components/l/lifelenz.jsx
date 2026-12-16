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
		"content": `<style>.qxxxp1buu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.5 20.5V36a6.5 6.5 0 1 0 13 0V12A6.5 6.5 0 0 0 36 5.5H12a6.5 6.5 0 1 0 0 13h15.5c1.108 0 2 .892 2 2");
}

.zyq7tab4c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.5 31.31A6.48 6.48 0 0 0 36 29.5h-4.5m-4 0h-7c-1.108 0-2-.892-2-2v-7m0-4V12a6.48 6.48 0 0 0-1.81-4.5M5.5 17.459V36a6.5 6.5 0 0 0 6.5 6.5h18.541");
}
</style><path class="zyq7tab4c"/><path class="qxxxp1buu"/>`,
		"fallback": "arcticons:lifelenz",
	});
}

export default Component;
