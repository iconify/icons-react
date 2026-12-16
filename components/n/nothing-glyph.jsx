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
		"content": `<style>.diivm2zkf {
  width: 7.4px;
  height: 7.4px;
  x: 12.9px;
  y: 12.9px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.gk3weac7q {
  width: 7.4px;
  height: 7.4px;
  x: 20.3px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.lh73x9fbt {
  width: 7.4px;
  height: 7.4px;
  x: 27.7px;
  y: 27.7px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.oe7k_obmr {
  width: 7.4px;
  height: 7.4px;
  x: 12.9px;
  y: 27.7px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.p5ojgvb1k {
  width: 7.4px;
  height: 7.4px;
  x: 27.7px;
  y: 12.9px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.seoxho51r {
  width: 7.4px;
  height: 7.4px;
  x: 5.5px;
  y: 20.3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.slf_q6bza {
  width: 7.4px;
  height: 7.4px;
  x: 20.3px;
  y: 20.3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.x23n8tbrj {
  width: 7.4px;
  height: 7.4px;
  x: 35.1px;
  y: 20.3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.ze792e07o {
  width: 7.4px;
  height: 7.4px;
  x: 20.3px;
  y: 35.1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}
</style><rect class="seoxho51r"/><rect class="slf_q6bza"/><rect class="x23n8tbrj"/><rect class="diivm2zkf"/><rect class="gk3weac7q"/><rect class="ze792e07o"/><rect class="p5ojgvb1k"/><rect class="oe7k_obmr"/><rect class="lh73x9fbt"/>`,
		"fallback": "arcticons:nothing-glyph",
	});
}

export default Component;
