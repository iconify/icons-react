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
		"content": `<style>.mu068hedt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 22v23.5c1.3-2.137 5-4 7.5-4m12 0H12m.5-19h23m-31-.5C4.5 11.23 13.23 2.5 24 2.5S43.5 11.23 43.5 22S34.77 41.5 24 41.5");
}

.yyvjtgs4b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.132 30.632A11.5 11.5 0 1 1 35.5 22.5");
}
</style><path class="mu068hedt"/><path class="yyvjtgs4b"/>`,
		"fallback": "arcticons:ejabberd",
	});
}

export default Component;
