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
		"content": `<style>.ro948mboz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.534 5.5h19.205l9.704 9.01v11.067c0 11.324-9.26 14.248-14.323 16.923c-5.545-2.554-14.202-5.636-14.338-16.923z");
}

.tp66vgb1h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.326 25.767a3.5 3.5 0 1 1 3.286 0m-.035.019l1.439 7.603h-6.1l1.439-7.607m-1.875-2.834H9.74m17.719 0h11.007M24.121 19.18V5.5m0 27.889V42.5m4.618-37v9.01m9.704.001h-9.704");
}
</style><path class="ro948mboz"/><path class="tp66vgb1h"/>`,
		"fallback": "arcticons:cryptpad",
	});
}

export default Component;
