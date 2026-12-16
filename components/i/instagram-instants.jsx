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
		"content": `<style>.ar_lp9bko {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m41.331 6.669l-4.372 6.904l5.19 3.244l-6.117.215l-.215 6.116l-3.244-5.189l-6.904 4.372l4.372-6.904l-5.19-3.244l6.117-.215l.215-6.116l3.244 5.189z");
}

.f45tdz76l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 22.5v16c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4h16");
}
</style><path class="f45tdz76l"/><path class="ar_lp9bko"/>`,
		"fallback": "arcticons:instagram-instants",
	});
}

export default Component;
