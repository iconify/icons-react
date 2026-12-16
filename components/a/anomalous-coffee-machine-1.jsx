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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lfdh07xio {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.744 17.823a.63.63 0 0 1 .596.302c1.978 3.44-.246 8.753-5.132 12.072c-4.528 3.075-9.804 3.394-12.519.951c-.393-.353-.172-1.001.349-1.089c9.166-1.543 4.478-11.276 16.706-12.236");
}

.ye_etac1p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.893 17.907c-11.467 1.375-6.662 11.166-16.626 12.259a.63.63 0 0 1-.614-.3c-1.967-3.443.257-8.747 5.138-12.062c4.483-3.045 9.7-3.388 12.438-1.024a.64.64 0 0 1-.336 1.127");
}
</style><path class="ye_etac1p"/><path class="lfdh07xio"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:anomalous-coffee-machine-1",
	});
}

export default Component;
