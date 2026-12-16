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
		"content": `<style>.tysfdslob {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M39.827 18.827L18.146 6.309c-3.982-2.299-8.96.575-8.96 5.173v25.036c0 4.598 4.978 7.472 8.96 5.173l21.681-12.518c3.983-2.3 3.983-8.047 0-10.346");
}

.urie5fl3c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.916 26.007a12.32 12.32 0 0 0 7.645 9.674m-3.472-13.724l-4.796-5.909l-4.796 5.909");
}
</style><path class="tysfdslob"/><path class="urie5fl3c"/>`,
		"fallback": "arcticons:mochy",
	});
}

export default Component;
