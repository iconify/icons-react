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
		"content": `<style>.g2gz3-bvv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33 27.5v-11h-8.5v5m10.5 19v-6H21v6m6.5-24V19m2.5-2.5V18");
}

.rlgxze-0j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21 40.5h-2.5c-2.77 0-7-4.23-7-7v-6m0-6v-7c0-2.77 4.23-7 7-7h19c2.77 0 7 4.23 7 7v19c0 2.77-4.23 7-7 7H35m-22.5-16c0-1.25-3.75-4-5.75-4S3.5 23 3.5 24.5s1.25 4 3.25 4s5.75-2.75 5.75-4m-1-3h13m-13 6H33");
}
</style><path class="rlgxze-0j"/><path class="g2gz3-bvv"/>`,
		"fallback": "arcticons:authentik",
	});
}

export default Component;
