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
		"content": `<style>.aiyt56bhj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.044 36.844v5.66m10.52-15.14h5.943m0 0v15.14h-16.47m5.966-18.5v-1.5m-8-6.5h1.5m0-10.5v10.5m6.5 6.5h10.5m-10.5 1.5a8 8 0 1 1-8-8m-2.033 20.84v5.66m-10.81-16.47H5.5m5.66-4.067H5.5m15-16.47l.135 5.943m15.92 15.92a13 13 0 0 1-10.52 9.475m-4.067 0a13 13 0 0 1-10.81-10.81m0-4.067a13 13 0 0 1 9.475-10.52m-15.14 14.59v16.47h16.47m-16.47-20.53V5.498h15");
}
</style><path class="aiyt56bhj"/>`,
		"fallback": "arcticons:chimera-linux",
	});
}

export default Component;
