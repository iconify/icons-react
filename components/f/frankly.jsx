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

.rsfu40e4g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.984 25.694a5.083 5.083 0 0 1 5.083-5.083m-5.083 0v13.47m-8.47-.001V17.308a3.56 3.56 0 0 1 3.558-3.558c1.75 0 2.844.519 3.594 1.489M12.5 20.611h7.116M34.663 34.25c.515-.57.837-1.318.837-2.147a3.216 3.216 0 1 0-6.433 0c0 .83.322 1.577.837 2.148z");
}
</style><rect class="j3s9ivbxi"/><path class="rsfu40e4g"/>`,
		"fallback": "arcticons:frankly",
	});
}

export default Component;
