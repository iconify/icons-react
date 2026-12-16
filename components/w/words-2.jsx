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
		"content": `<style>.inbbc6dbi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.825 39.224L8.868 34.478a3.23 3.23 0 0 1-2.293-3.955l5.98-22.622A3.23 3.23 0 0 1 16.51 5.61l22.622 5.98a3.23 3.23 0 0 1 2.293 3.955L36.937 32.51");
}

.lfmbucb4u {
  cx: 32.233px;
  cy: 36.395px;
  r: 6.105px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.va3eecobr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m32.233 18.247l-6.701 12.158l.191-13.881l-6.701 12.159l.191-13.882M29.93 35.718a2.14 2.14 0 0 1 4.148-1.023c.19.652.102 1.348-.28 1.837c-.711.905-3.072 3.43-3.072 3.43l4.204-.789");
}
</style><path class="inbbc6dbi"/><path class="va3eecobr"/><circle class="lfmbucb4u"/>`,
		"fallback": "arcticons:words-2",
	});
}

export default Component;
