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
		"content": `<style>.c5e0dzhcm {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m23.625 20.924l-9.09-4.51L42.8 10.232l-14.423 25.08l-1.557-10.027L5.201 37.768Z");
}
</style><path class="c5e0dzhcm"/>`,
		"fallback": "arcticons:create-shortcut",
	});
}

export default Component;
