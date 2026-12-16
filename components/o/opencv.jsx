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
		"content": `<style>.a-mjg5b4n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.14 22.197a8.93 8.93 0 1 1 9.7.06m-6.48 11.02a8.93 8.93 0 1 1-4.71-7.88m21.76.37a8.93 8.93 0 1 1-9.59-.06");
}

.fclplf--e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.72 18.047a4.2 4.2 0 1 1 4.72-.05m-8.81 15.28a4.2 4.2 0 1 1-2.22-3.7m21.59.35a4.15 4.15 0 1 1-4.84-.06m-10.44-11.82l-2.58 4.15m-1.49 3.2l-2.24 4.18m13.43-7.32l-2.4-4.26m3.38 7.71l2.37 4.16m4.81.06l2.38-4.16m-17.07 7.51h-4.63");
}
</style><path class="a-mjg5b4n"/><path class="fclplf--e"/>`,
		"fallback": "arcticons:opencv",
	});
}

export default Component;
