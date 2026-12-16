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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dljlureja {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.87 16.46v14.91m5.56-14.91v14.91m4.68-10.24H16.19m14.92 5.56H16.19");
}
</style><circle class="cpk0fnbgt"/><path class="dljlureja"/>`,
		"fallback": "arcticons:sudoku-you",
	});
}

export default Component;
