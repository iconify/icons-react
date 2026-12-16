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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hee9h0cme {
  cx: 23px;
  cy: 12.5px;
  r: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pxig4gbnp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.5 36L23 15.5L33.5 36h-3m-8.448-16.495L30.501 36m-11.237-.043h-3");
}
</style><circle class="cpk0fnbgt"/><path class="pxig4gbnp"/><circle class="hee9h0cme"/>`,
		"fallback": "arcticons:invidious",
	});
}

export default Component;
