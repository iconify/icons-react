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
		"content": `<style>.b9qy439ph {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.031 27.063v-.973m-1.772-12.182h1.772m-1.772 2.075h1.772m-4.626-.892l7.485 6.281");
}

.et80r6iyr {
  cx: 19.618px;
  cy: 22.623px;
  r: 1.947px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.fajv00bwq {
  cx: 24px;
  cy: 38.554px;
  r: 1.489px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.j07pfwb2s {
  cx: 28.382px;
  cy: 22.623px;
  r: 1.947px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.l7t315b6s {
  width: 21.593px;
  height: 39px;
  x: 13.204px;
  y: 4.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.263px;
  ry: 4.263px;
}

.llwnl6bim {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16 33.98h16");
}

.n1zvhzb0k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.031 12.911v9.772");
}

.py-1pkbqp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m17.754 24.188l.746-.626m10.471-6.473l-1.14-1.358m-.45 2.692l-1.14-1.358");
}

.s5l7n8obl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m30.246 24.188l-.746-.626m-10.471-6.473l1.14-1.358m.45 2.692l1.14-1.358m6.836-1.974l-7.485 6.281");
}

.ui5btgdme {
  cx: 24.031px;
  cy: 24.629px;
  r: 1.947px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="n1zvhzb0k"/><circle class="ui5btgdme"/><path class="b9qy439ph"/><circle class="j07pfwb2s"/><path class="s5l7n8obl"/><circle class="et80r6iyr"/><path class="py-1pkbqp"/><rect class="l7t315b6s"/><path class="llwnl6bim"/><circle class="fajv00bwq"/>`,
		"fallback": "arcticons:ubs-mobilepass",
	});
}

export default Component;
