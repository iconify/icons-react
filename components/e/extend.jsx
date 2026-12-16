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
		"content": `<style>.h_271rkru {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.942 36.382h16.23v5.086h-16.23zm2.326-4.937a8.23 8.23 0 0 0-8.228-8.229m14.584 8.229c0-8.055-6.53-14.585-14.584-14.585m2.724 14.585a2.724 2.724 0 0 0-2.724-2.724v2.724z");
}

.lre6rmb0s {
  width: 37px;
  height: 29.85px;
  x: 5.5px;
  y: 6.532px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.929px;
  ry: 1.929px;
}
</style><rect class="lre6rmb0s"/><path class="h_271rkru"/>`,
		"fallback": "arcticons:extend",
	});
}

export default Component;
