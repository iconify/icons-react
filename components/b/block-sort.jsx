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
		"content": `<style>.xw7ypvwfj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.295 33.454C4.685 32.23 4.5 31.603 4.5 24.003c0-7.616.19-8.253 2.827-9.46c1.243-.569 12.222-.545 13.38.03c2.46 1.22 2.638 1.855 2.638 9.43s-.177 8.21-2.637 9.43c-1.154.572-12.203.59-13.413.021m22.24.144c-3.334-1.18-3.498-5.989-.264-7.736c.95-.514 10.957-.513 11.917 0c3.24 1.735 3.027 6.6-.339 7.747c-1.025.35-10.322.34-11.315-.011m0-11.348c-3.334-1.18-3.498-5.988-.264-7.736c.95-.514 10.957-.513 11.917 0c3.24 1.735 3.027 6.6-.339 7.747c-1.025.35-10.322.34-11.315-.011");
}
</style><path class="xw7ypvwfj"/>`,
		"fallback": "arcticons:block-sort",
	});
}

export default Component;
