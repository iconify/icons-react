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
		"content": `<style>.g0zdfbcmf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.19 22.79c5.231-4.273 10.35-8.696 15.69-12.84c-2.804 4.308-5.687 8.559-8.491 12.87c-2.405.011-4.81.011-7.203-.023zm4.422 2.382c2.416 0 4.821 0 7.225.034c-5.265 4.251-10.36 8.707-15.72 12.84c2.804-4.308 5.687-8.57 8.491-12.88z");
}

.wnyvi_bes {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5C12.15 2.5 2.5 12.147 2.5 24S12.147 45.5 24 45.5S45.5 35.853 45.5 24S35.853 2.5 24 2.5");
}
</style><path class="wnyvi_bes"/><path class="g0zdfbcmf"/>`,
		"fallback": "arcticons:socket-io",
	});
}

export default Component;
