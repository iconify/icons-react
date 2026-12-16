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
		"content": `<style>.csrxhpbql {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8 7.943c1 1.5.75 2.75 5.5 5.25m11.5-2.75c-2-3-7-4.25-17-2.75m12 33.25c0-1.75-1.5-3.75-3.5-6");
}

.jlzcz6bmx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 40.943c3.5-6 6-12 5-17.5c-2.75-12.75 13.75-16.75 17.75-10.5c2.5 3.75 9.5 8 14.25 12c-6.5-3-12.25-3.75-16.75-.75c7.25 6 6.75 16.75 6.75 16.75");
}

.s2inhxbqg {
  cx: 22.5px;
  cy: 16.943px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="jlzcz6bmx"/><path class="csrxhpbql"/><circle class="s2inhxbqg"/>`,
		"fallback": "arcticons:woodpecker-ci",
	});
}

export default Component;
