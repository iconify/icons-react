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
		"content": `<style>.ml6g4ab0k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.329 15.84a8.414 8.414 0 0 0-16.829 0v16.32a8.414 8.414 0 0 0 16.829 0z");
}

.w32l0pbri {
  cx: 34.086px;
  cy: 15.841px;
  r: 8.414px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="w32l0pbri"/><path class="ml6g4ab0k"/>`,
		"fallback": "arcticons:rool",
	});
}

export default Component;
