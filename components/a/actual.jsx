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
		"content": `<style>.vzpjb9bmb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.28 23.485L5.5 34.163zm8.832 18.788L24.93 5.727L8.756 41.67L42.5 28.38");
}
</style><path class="vzpjb9bmb"/>`,
		"fallback": "arcticons:actual",
	});
}

export default Component;
