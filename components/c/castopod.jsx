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
		"content": `<style>.cb_pf_b-i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13 38.5s0-3 3-3h16c3 0 3 3 3 3M13 16h22c2.77 0 5 2.23 5 5v2c0 2.77-2.23 5-5 5H13c-2.77 0-5-2.23-5-5v-2c0-2.77 2.23-5 5-5");
}

.dv2ecdbxs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.4 23a3 3 0 1 1 5.196 0s-1.67-.75-2.598-.75S12.4 23 12.4 23m18 0a3 3 0 1 1 5.196 0s-1.67-.75-2.598-.75S30.4 23 30.4 23M27 24c0 .715-.572 1.375-1.5 1.732a4.33 4.33 0 0 1-3 0C21.572 25.375 21 24.714 21 24M8 15.5c0-1.38 1.79-2.5 4-2.5m28 2.5c0-1.38-1.79-2.5-4-2.5");
}

.ot-wuu0pw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13 38.5H6.5c-1.108 0-2-.892-2-2v-25c0-1.108.892-2 2-2h35c1.108 0 2 .892 2 2v25c0 1.108-.892 2-2 2H35");
}
</style><path class="ot-wuu0pw"/><path class="cb_pf_b-i"/><path class="dv2ecdbxs"/>`,
		"fallback": "arcticons:castopod",
	});
}

export default Component;
