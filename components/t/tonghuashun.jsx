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
		"content": `<style>.ujmirbcwj {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M39.8 13.09h3.7v16.583h-3.7zm-5.884 5.126h3.7v6.128h-3.7zm-5.883 3.505h3.7v3.132h-3.7zm-5.883 4.03h3.7v6.23h-3.7zm-5.884-1.881h3.701v4.836h-3.7zm-5.883 6.142h3.7v4.786h-3.7zm-5.883.915h3.7v3.77H4.5Zm1.85 0v-1.393m5.884.478v-.73m0 5.516v2.288m5.883-13.216v-2.285M24 25.751v-1.684m5.883-2.346v-.783m0 3.915v2.3m5.883-2.809v1.54M41.65 13.09s.273-2.346 0-2.187m0 18.77v1.803");
}
</style><path class="ujmirbcwj"/>`,
		"fallback": "arcticons:tonghuashun",
	});
}

export default Component;
