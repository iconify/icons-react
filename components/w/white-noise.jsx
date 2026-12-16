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
		"content": `<style>.b_3mvrb5q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.543 31.929h6.871");
}

.f846wxbdb {
  width: 6.871px;
  height: 15.857px;
  x: 35.629px;
  y: 21.357px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.057px;
  ry: 1.057px;
}

.goxxrqbqq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.586 31.929h6.871m-6.871-5.286h6.871m-6.871-5.286h6.871");
}

.o5etlibku {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 31.929h6.871M5.5 26.643h6.871M5.5 21.357h6.871M5.5 16.071h6.871");
}

.pfco-4fcs {
  width: 6.871px;
  height: 10.571px;
  x: 15.543px;
  y: 26.643px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.057px;
  ry: 1.057px;
}

.r6k5bo52w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.629 31.929H42.5m-6.871-5.286H42.5");
}

.s0rcu6_cu {
  width: 6.871px;
  height: 21.143px;
  x: 25.586px;
  y: 16.071px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.057px;
  ry: 1.057px;
}

.xfae61tkg {
  width: 6.871px;
  height: 26.429px;
  x: 5.5px;
  y: 10.786px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.057px;
  ry: 1.057px;
}
</style><rect class="xfae61tkg"/><path class="o5etlibku"/><rect class="pfco-4fcs"/><path class="b_3mvrb5q"/><rect class="s0rcu6_cu"/><path class="goxxrqbqq"/><rect class="f846wxbdb"/><path class="r6k5bo52w"/>`,
		"fallback": "arcticons:white-noise",
	});
}

export default Component;
