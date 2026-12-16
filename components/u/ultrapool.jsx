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

.g62b2_bea {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.3 19.633h6.733M20.3 9.567h3.367v10.066");
}

.os75l5bzc {
  cx: 23.338px;
  cy: 15px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 11.129px;
  ry: 10.3px;
}
</style><circle class="cpk0fnbgt"/><ellipse class="os75l5bzc"/><path class="g62b2_bea"/>`,
		"fallback": "arcticons:ultrapool",
	});
}

export default Component;
