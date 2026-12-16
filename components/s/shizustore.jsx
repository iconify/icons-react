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
		"content": `<style>.k3og61zgq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 23.548c2.2 0 4.8-1.8 6.2-2.3q.6-.2.8.4c.4 1.5.4 3.3.2 4.7c1.4 1.6 1.6 5-.2 7.3c-1.7 1.9-4.3 2.3-7 2.3s-5.3-.4-7-2.3c-1.8-2.3-1.6-5.7-.2-7.3c-.2-1.4-.2-3.2.2-4.7q.2-.6.8-.4c1.4.5 4 2.3 6.2 2.3");
}

.kan74twrw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.2 18.548v-5.8a5.8 5.8 0 0 1 11.6 0v5.8m-9.5-3.5h7.4");
}

.o3tuycc1n {
  cx: 20.5px;
  cy: 28.848px;
  r: 0.75px;
  fill: currentColor;
}

.t0j3ogb4n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.1 15.048h-2.5q-1.6 0-1.8 1.9l-1.8 21.6q-.2 2.5 2.6 2.5h22.8q2.8 0 2.6-2.5l-1.8-21.6q-.2-1.9-1.8-1.9h-2.5");
}

.xtwhtsbat {
  cx: 27.5px;
  cy: 28.848px;
  r: 0.75px;
  fill: currentColor;
}
</style><path class="kan74twrw"/><path class="t0j3ogb4n"/><path class="k3og61zgq"/><circle class="o3tuycc1n"/><circle class="xtwhtsbat"/>`,
		"fallback": "arcticons:shizustore",
	});
}

export default Component;
