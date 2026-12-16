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
		"content": `<style>.byzhlib5u {
  cx: 20px;
  cy: 20px;
  r: 10.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.iasr-7wcw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m32.5 27.5l10 10l-5 5l-10-10");
}

.wfov5b5ey {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.746 12.692a8 8 0 0 1 10.981 9.379");
}

.z97s58bjx {
  cx: 20px;
  cy: 20px;
  r: 14.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="iasr-7wcw"/><circle class="z97s58bjx"/><circle class="byzhlib5u"/><path class="wfov5b5ey"/>`,
		"fallback": "arcticons:searxng",
	});
}

export default Component;
