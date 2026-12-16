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
		"content": `<style>.gyt0yxb6i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.378 28.51h3.244v5.402h-3.244zM24 12.882V5.5m-6.228 7.382l-3.061-4.321m15.517 4.321l3.061-4.321");
}

.uuue1ib_j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.853 17.12H15.147a1.236 1.236 0 0 0-1.07 1.855l5.132 8.89v12.51c0 1.174.951 2.125 2.125 2.125h5.332a2.124 2.124 0 0 0 2.125-2.125v-12.51l5.132-8.89a1.236 1.236 0 0 0-1.07-1.854");
}
</style><path class="uuue1ib_j"/><path class="gyt0yxb6i"/>`,
		"fallback": "arcticons:flash-intensity",
	});
}

export default Component;
