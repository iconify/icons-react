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

.u2g0rz9lo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.829 16.701H35.5m-4.835 14.598V19.57M12.5 16.701v14.598m9.671-14.598v14.598m-6.548-7.326h6.548");
}
</style><rect class="j3s9ivbxi"/><path class="u2g0rz9lo"/>`,
		"fallback": "arcticons:hot-topic",
	});
}

export default Component;
