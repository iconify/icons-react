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
		"content": `<style>.d4ho7o7lf {
  cx: 13.748px;
  cy: 32.169px;
  r: 0.872px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.me6i_qp5n {
  cx: 11.891px;
  cy: 28.032px;
  r: 1.336px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.r4gkwz5br {
  cx: 36.109px;
  cy: 28.032px;
  r: 1.336px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.v8m-cdbwn {
  cx: 34.252px;
  cy: 32.169px;
  r: 0.872px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.zelc9tcwg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.17 41.696h23.66m1.169-35.18za180.4 180.4 0 0 0-25.998 0a3.835 3.835 0 0 0-3.547 3.528L5.507 35.105a2.397 2.397 0 0 0 2.39 2.583h32.206a2.397 2.397 0 0 0 2.39-2.583l-1.947-25.061a3.835 3.835 0 0 0-3.547-3.528m-19.601 4.52h13.204");
}
</style><path class="zelc9tcwg"/><circle class="me6i_qp5n"/><circle class="d4ho7o7lf"/><circle class="r4gkwz5br"/><circle class="v8m-cdbwn"/>`,
		"fallback": "arcticons:trenes-argentinos",
	});
}

export default Component;
