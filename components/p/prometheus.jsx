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
		"content": `<style>.au3t8xbqp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.3 38.7a6.5 6.5 0 0 1-12.56 0zm-16.8-6.2v4h21v-4zm21-2C37 28 37 27 37.5 25c-1.5 0-4.5 0-7 1.5m-17 4h21m-17-4c-5-4.5-.5-11 0-17C19 11 20 13.5 20 16c.5-1.5 1-4 1-6c0-2.5 1.5-4 3-5c0 1-.25 2.25 0 3c.5 1.5 2 6.5 2.5 9.5c.5-3.5 1.5-7 3-10c0 2 0 4 .5 5.5c2 4 3.5 8 .5 13.5m-17 4C11 28 11 27 10.5 25c1.5 0 4.5 0 7 1.5");
}

.xm9uzjeuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="xm9uzjeuh"/><path class="au3t8xbqp"/>`,
		"fallback": "arcticons:prometheus",
	});
}

export default Component;
