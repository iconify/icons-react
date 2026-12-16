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
		"content": `<style>.bzhpambcc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.25 19h17m-17 2h17");
}

.cnf49_ble {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.85 12.5l2.4.8v15.6l-2.4.8zm4.9 2l3.5 1.1v4.9l-3.5-1zm6 2l3 .9v4.1l-3-.8zM5.25 43c4-4.5 12-5.5 21-7s14-4 16.5-6.5M16.25 43c3-2.5 10-3 16-4c5-1 8.5-3 10.5-5.5m-28.9 4.9l5.3 3.1m.6-4.4l5.5 2.9m1-4l5 3.1m1-4.4l4.5 2.9m.1-4.5l3.6 2.8");
}

.gd2unl1lw {
  cx: 14.75px;
  cy: 26.5px;
  r: 1.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hy94_iwbm {
  width: 5px;
  height: 5.5px;
  x: 15.75px;
  y: 11px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.8px;
  ry: 0.8px;
}

.jllsexbhm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.75 24v6m12-6v6m2.5-20.5l19 6v11l-19 6m5-21.4v19.8m6-17.9v16m5-14.4v12.8");
}

.n1qag0bwn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.25 32.5v-22a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v22z");
}

.ot0w9sb7g {
  width: 5px;
  height: 5.5px;
  x: 8.75px;
  y: 11px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.8px;
  ry: 0.8px;
}

.ssxelxbtw {
  cx: 14.75px;
  cy: 26.5px;
  r: 3.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.wqg3asbwh {
  width: 5px;
  height: 2.5px;
  x: 12.25px;
  y: 5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1px;
  ry: 1px;
}
</style><rect class="wqg3asbwh"/><path class="n1qag0bwn"/><rect class="ot0w9sb7g"/><rect class="hy94_iwbm"/><path class="bzhpambcc"/><circle class="ssxelxbtw"/><circle class="gd2unl1lw"/><path class="jllsexbhm"/><path class="cnf49_ble"/>`,
		"fallback": "arcticons:bd-train-tracking",
	});
}

export default Component;
