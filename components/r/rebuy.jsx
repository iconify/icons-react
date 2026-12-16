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
		"content": `<style>.ap-kcr03m {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.5 24.743v3.088a2.287 2.287 0 0 1-2.287 2.287a2.28 2.28 0 0 1-1.617-.67");
}

.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.k4w276bim {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.5 20.97v3.773a2.287 2.287 0 0 1-4.574 0V20.97m-6.739 0v3.773a2.287 2.287 0 0 0 4.574 0V20.97M9.5 27.03v-3.773a2.287 2.287 0 0 1 2.287-2.288m6.199 4.907a2.287 2.287 0 0 1-4.275-1.133v-1.486a2.287 2.287 0 0 1 4.575 0V24H13.71m6.8-.743a2.287 2.287 0 0 1 4.574 0v1.486a2.287 2.287 0 1 1-4.574 0m0 0v-6.861");
}
</style><path class="ap-kcr03m"/><path class="k4w276bim"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:rebuy",
	});
}

export default Component;
