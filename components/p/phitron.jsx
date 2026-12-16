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
		"content": `<style>.an8auno-k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.5 30.4c2.2-4.2 5.4-6.3 8.8-7.8l-.9-1.9l7 .9l-4 5.7l-.9-1.9c-3.8 1.7-7.4 3.8-10 8");
}

.vgeec-0sj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.5 22v17.7a2.8 2.8 0 1 0 5.6 0V36a2 2 0 0 1 2-2h3.3a9.5 9.5 0 0 0 0-19c-4.8 0-10.9 2.8-10.9 7");
}

.wesnzxbsu {
  cx: 11.9px;
  cy: 20.7px;
  r: 0.75px;
  fill: currentColor;
}

.ysnxfcfuz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m14.3 14.1l1 1.8q6 .4 9.4-5.2l-1-1.8m-11.8 5.4v6.1");
}

.z9jdj5naw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m10.1 14.5l6.2-8l10-1l-6.2 8z");
}
</style><path class="z9jdj5naw"/><path class="ysnxfcfuz"/><path class="vgeec-0sj"/><path class="an8auno-k"/><circle class="wesnzxbsu"/>`,
		"fallback": "arcticons:phitron",
	});
}

export default Component;
