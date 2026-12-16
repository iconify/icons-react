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
		"content": `<style>.mjajxqb4m {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.736 31.907L24 43.17l11.264-11.263M24 43.17v-39M10.757 23.72V12.068M37.243 23.72V12.068");
}
</style><path class="mjajxqb4m"/>`,
		"fallback": "arcticons:mornye",
	});
}

export default Component;
