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
		"content": `<style>.bkf9a9bak {
  cx: 37px;
  cy: 13px;
  r: 0.75px;
  fill: currentColor;
}

.bujd-e9ac {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 20.95v2.7m7-1.15c0 .55-.45 1-1 1s-1-.45-1-1v-.65c0-.55.45-1 1-1s1 .45 1 1m0 1.65v-2.7m2 .85h1m2 .175c0-.55.45-1 1-1s1 .45 1 1v.65c0 .55-.45 1-1 1s-1-.45-1-1m0 1v-4M33 15c1.059 1.059 3.94 1.06 5 0m-23-2.5h10m-10 2h6");
}

.n0m7z9r1g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15 23.6v-3.95l2 4l2-4v4m2-2h1m4 0h1");
}

.nhk22fb1z {
  cx: 34px;
  cy: 13px;
  r: 0.75px;
  fill: currentColor;
}

.qnaeiom4y {
  cx: 24px;
  cy: 19.25px;
  r: 0.75px;
  fill: currentColor;
}

.wyeo3fgsi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 21.5v10l6 6m-6-16l6 5m0 0v11m0-11L42 27M11.5 37.5h31m0 0L42 27m-2-.033V10.5H13v16.049M42 27l-2-1.5m-34.5-4H13");
}
</style><path class="wyeo3fgsi"/><path class="n0m7z9r1g"/><circle class="qnaeiom4y"/><circle class="bkf9a9bak"/><circle class="nhk22fb1z"/><path class="bujd-e9ac"/>`,
		"fallback": "arcticons:mail-in-a-box",
	});
}

export default Component;
