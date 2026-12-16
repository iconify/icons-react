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
		"content": `<style>.doghthkdt {
  cx: 18.44px;
  cy: 8.495px;
  r: 3.995px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.p2fmseb7f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m12.547 17.683l9.41-1.792V43.5");
}

.p3hczs86i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.169 17.184V43.5m-2.971 0h22.87l.734-7.292c-1.148 4.644-5.028 7.292-8.024 7.292");
}
</style><path class="p3hczs86i"/><path class="p2fmseb7f"/><circle class="doghthkdt"/>`,
		"fallback": "arcticons:linga",
	});
}

export default Component;
