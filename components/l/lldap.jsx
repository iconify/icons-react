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
		"content": `<style>.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.wyt1j7b0p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.1 19v10h4M8.2 19v10h4m7.8 0V19h1.8c1.9 0 3.5 2.6 3.5 4.5v1c0 1.9-1.6 4.5-3.5 4.5zm11.7-2.7h-3.6m-.9 2.7l2.7-10l2.7 10m1.9 0V19h2.6c1.5 0 2.7 1.7 2.7 3.2s-1.2 3.2-2.7 3.2h-2.6");
}
</style><rect class="j3s9ivbxi"/><path class="wyt1j7b0p"/>`,
		"fallback": "arcticons:lldap",
	});
}

export default Component;
