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

.m585l1_rn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.833 27.124c.491.638 1.106.876 1.962.876h1.184a1.996 1.996 0 0 0 1.996-1.996v-.008A1.996 1.996 0 0 0 10.979 24H9.673a2 2 0 0 1-1.998-1.998c0-1.106.896-2.002 2.002-2.002h1.178c.856 0 1.47.238 1.962.877M14.475 28v-5.3m4 5.3v-3.3a2 2 0 1 0-4 0m9.5 1.3a2 2 0 1 1-4 0v-1.3a2 2 0 1 1 4 0m0 3.3v-5.3m1.5 2a2 2 0 1 1 4 0V26a2 2 0 1 1-4 0m0 2v-8m5.5 4.7a2 2 0 1 1 4 0V26a2 2 0 1 1-4 0m0 2v-8");
}

.ok4cll-3x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.475 22.7V28m1.5-5.3h2.1m-1.05-1.65V27a1 1 0 0 0 1 1h.3");
}

.w9e1_g7vg {
  cx: 36.475px;
  cy: 20.25px;
  r: 0.75px;
  fill: currentColor;
}
</style><rect class="j3s9ivbxi"/><path class="m585l1_rn"/><circle class="w9e1_g7vg"/><path class="ok4cll-3x"/>`,
		"fallback": "arcticons:snabbit",
	});
}

export default Component;
