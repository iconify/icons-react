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

.j406yb73s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.625 14.875a5.375 5.375 0 0 0 10.75 0a5.375 5.375 0 0 0-10.75 0");
}

.j6_6v5i_z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 9.5v10.75c-1.643 0-2.975-2.406-2.975-5.375S22.357 9.5 24 9.5s2.975 2.406 2.975 5.375S25.643 20.25 24 20.25");
}

.n6trtlbsv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.655 13.438c-2.456.473-6.854.47-9.31 0m9.31 2.874c-2.412.646-6.895.647-9.31 0");
}
</style><path class="j6_6v5i_z"/><path class="n6trtlbsv"/><path class="j406yb73s"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:rss-bridge",
	});
}

export default Component;
