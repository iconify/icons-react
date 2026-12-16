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
		"content": `<style>.did7nrjzv {
  cx: 11.654px;
  cy: 36.484px;
  r: 6.016px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nq0ya3wuq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.348 42.5a6 6 0 0 1-4.255-1.763L7.4 16.045a6.014 6.014 0 0 1 0-8.508a6.014 6.014 0 0 1 8.507 0L30.33 21.958V11.516a6.017 6.017 0 0 1 12.033 0v24.968a6.015 6.015 0 0 1-6.015 6.016");
}
</style><circle class="did7nrjzv"/><path class="nq0ya3wuq"/>`,
		"fallback": "arcticons:novig",
	});
}

export default Component;
