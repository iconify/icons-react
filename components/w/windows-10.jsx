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
		"content": `<style>.bqaxicp4c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.464 42.5L5.536 37.386V10.614L42.464 5.5zM5.536 23.549h36.928M20.439 39.45V8.563");
}
</style><path class="bqaxicp4c"/>`,
		"fallback": "arcticons:windows-10",
	});
}

export default Component;
