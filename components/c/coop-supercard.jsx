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
		"content": `<style>.dbemxhbdh {
  cx: 26.699px;
  cy: 20.677px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.308px;
  ry: 2.715px;
}

.h9psbcbav {
  cx: 20.078px;
  cy: 20.677px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.314px;
  ry: 2.715px;
}

.jt1628bzd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6 30.396h36");
}

.kj4qbtf9v {
  width: 36px;
  height: 26.005px;
  x: 6px;
  y: 10.997px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.l3e6_ff4f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.483 17.962v7.895");
}

.mull51b9q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.764 20.677c0 1.5-1.536 2.715-3.431 2.715S9.9 22.177 9.9 20.677s1.536-2.715 3.431-2.715a4.2 4.2 0 0 1 1.56.296");
}

.yzw_swbwe {
  cx: 34.791px;
  cy: 20.677px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.308px;
  ry: 2.715px;
}
</style><ellipse class="h9psbcbav"/><path class="mull51b9q"/><ellipse class="dbemxhbdh"/><ellipse class="yzw_swbwe"/><path class="l3e6_ff4f"/><rect class="kj4qbtf9v"/><path class="jt1628bzd"/>`,
		"fallback": "arcticons:coop-supercard",
	});
}

export default Component;
