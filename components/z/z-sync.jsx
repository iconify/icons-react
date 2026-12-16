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
		"content": `<style>.p1byr6m9w {
  cx: 26.065px;
  cy: 24px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 13.42px;
  ry: 19.5px;
}

.xwbrtbbrt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.288 4.88C13.144 6.665 8.515 14.546 8.515 24c0 9.423 4.6 17.286 10.716 19.104m2.704.396c7.412 0 13.42-8.73 13.42-19.5S29.348 4.5 21.936 4.5");
}
</style><ellipse class="p1byr6m9w"/><path class="xwbrtbbrt"/>`,
		"fallback": "arcticons:z-sync",
	});
}

export default Component;
