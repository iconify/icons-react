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

.xaa2y81cm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5L11.797 18.77l4.068 15.108h15.108l13.146-17.459M18.77 19.351h10.46m-5.23 0v8.135");
}
</style><circle class="cpk0fnbgt"/><path class="xaa2y81cm"/>`,
		"fallback": "arcticons:tweakers",
	});
}

export default Component;
