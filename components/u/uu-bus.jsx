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
		"content": `<style>.dea0fibtj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.5 19v3.5M13 31v4m8.5-4v4M13 32.5l3.5-1.5H18l2 1.5h1.5m-8.5 2l3 1h2.5l3-2m-5-.3l2 1.4");
}

.f3c7ynz1k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.7 35.3L30 38l2-1l2 1l-.7-2.7");
}

.fdvlo9b8b {
  cx: 32px;
  cy: 33.2px;
  r: 2.3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nxr-l4cml {
  width: 6px;
  height: 5px;
  x: 16px;
  y: 19px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.5px;
  ry: 0.5px;
}

.uurx_xe0z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16 10c-1.5-1-3.5-1.2-5-.8v5.3c1.5-.4 3.5-.2 5 .7c1.5-.9 3.5-1.1 5-.7V9.2c-1.5-.4-3.5-.2-5 .8m0 0v5.2m16-6.7c-1.5 2-1.5 4.5 0 6c1.5-1.5 1.5-4 0-6");
}

.uvhmc8bne {
  cx: 16.3px;
  cy: 25.5px;
  r: 0.75px;
  fill: currentColor;
}

.v7_19onfp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.5 5h27q2 0 2 2v23c0 7-6.5 11-15.5 13.5C15 41 8.5 37 8.5 30V7q0-2 2-2M24 5v12m0 10v16.5M8.5 22h6m19 0h6");
}

.w_cuxebhb {
  width: 8px;
  height: 3.5px;
  x: 23.5px;
  y: 19px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.5px;
  ry: 0.5px;
}

.w2l54iluk {
  cx: 32px;
  cy: 33.2px;
  r: 0.75px;
  fill: currentColor;
}

.xgvjr1bfa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32 14.5c-2.5 0-4.5-1.5-5-3.5c2 0 3.5 1 5 3.5m0 0c2.5 0 4.5-1.5 5-3.5c-2 0-3.5 1-5 3.5M17.4 27h-2.9v-8a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v8h-2.9m-3.2 0h-6.8m-3.2 0a1.6 1.6 0 1 0 3.2 0m6.8 0a1.6 1.6 0 1 0 3.2 0");
}
</style><path class="v7_19onfp"/><path class="uurx_xe0z"/><path class="xgvjr1bfa"/><rect class="nxr-l4cml"/><rect class="w_cuxebhb"/><path class="dea0fibtj"/><circle class="fdvlo9b8b"/><path class="f3c7ynz1k"/><circle class="uvhmc8bne"/><circle class="w2l54iluk"/>`,
		"fallback": "arcticons:uu-bus",
	});
}

export default Component;
