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
		"content": `<style>.foxufbbna {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.315 30.15c0 1.75-1.149 3.6-1.149 3.6h3.62v-6.043a5.716 5.716 0 0 0-5.716-5.716h-.383a5.716 5.716 0 0 0-5.716 5.716v6.044h3.619s-1.149-1.85-1.149-3.6M42.5 42.132c-.17-2.77-1.977-4.513-3.628-5.528c-.183 2.094-2.342 3.759-4.995 3.759s-4.812-1.665-4.994-3.759c-1.652 1.015-3.46 2.757-3.628 5.528M5.5 40.324c2.443-3.319 4.193-3.72 8.022-3.72m10.22 1.239c-1.51-1.065-3.129-1.239-5.649-1.239m-2.401 4.704v-3.464m8.337-31.975v9.039");
}

.i6pn1ebht {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m18.221 16.301l.69-.579m9.688-5.988l-1.054-1.256m-.417 2.49l-1.054-1.256");
}

.kn-o_mbfi {
  width: 9.9px;
  height: 12.854px;
  x: 10.742px;
  y: 20.569px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.95px;
  ry: 4.95px;
}

.lj7_o1bls {
  cx: 24.029px;
  cy: 16.709px;
  r: 1.801px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ls80-m5sw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.029 18.961v-.901m-1.64-11.27h1.64m-1.64 1.92h1.64m-4.28-.825l6.925 5.811");
}

.lxsh8gbgy {
  cx: 19.946px;
  cy: 14.854px;
  r: 1.801px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.o8j5spbaf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m29.779 16.301l-.69-.579m-9.688-5.988l1.054-1.256m.417 2.49l1.054-1.256m6.325-1.827l-6.925 5.811");
}

.yitvk-bxc {
  cx: 28.054px;
  cy: 14.854px;
  r: 1.801px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><rect class="kn-o_mbfi"/><path class="foxufbbna"/><circle class="lj7_o1bls"/><path class="ls80-m5sw"/><circle class="yitvk-bxc"/><path class="o8j5spbaf"/><circle class="lxsh8gbgy"/><path class="i6pn1ebht"/>`,
		"fallback": "arcticons:ubs-my-hub",
	});
}

export default Component;
