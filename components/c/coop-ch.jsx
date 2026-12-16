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
		"content": `<style>.i1-thbcyq {
  cx: 34.715px;
  cy: 22.776px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.285px;
  ry: 2.696px;
}

.j3s9ivbxi {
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

.k0ok-9-jn {
  cx: 26.68px;
  cy: 22.776px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.285px;
  ry: 2.696px;
}

.vfp3wog9d {
  cx: 20.105px;
  cy: 22.776px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.291px;
  ry: 2.696px;
}

.w39p7d99k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.43 20.08v7.84");
}

.wq7nglbav {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.815 22.776c0 1.49-1.526 2.696-3.408 2.696S10 24.265 10 22.776s1.526-2.696 3.407-2.696c.558 0 1.084.106 1.548.294");
}
</style><ellipse class="vfp3wog9d"/><path class="wq7nglbav"/><ellipse class="k0ok-9-jn"/><ellipse class="i1-thbcyq"/><path class="w39p7d99k"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:coop-ch",
	});
}

export default Component;
