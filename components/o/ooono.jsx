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
		"content": `<style>.cvz60ub_v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m28.32 34.24l.439-10.048l7.165 10.38l.439-10.048");
}

.gs54wfbpq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 25.49a4.9 4.9 0 0 0 2.418.63a4.93 4.93 0 0 0 4.931-4.932a4.938 4.938 0 0 0-7.349-4.31m37 15.82c-1.7-.78-2.882-2.488-2.882-4.485S40.801 24.5 42.5 23.72");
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

.p_--t8nxg {
  cx: 19.997px;
  cy: 26.937px;
  r: 4.936px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><rect class="j3s9ivbxi"/><path class="cvz60ub_v"/><circle class="p_--t8nxg"/><path class="gs54wfbpq"/>`,
		"fallback": "arcticons:ooono",
	});
}

export default Component;
