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
		"content": `<style>.ia0yk9hsu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.934 42.5c6.85 0 12.402-5.553 12.402-12.403s-5.553-12.402-12.402-12.402l3.205 11.048a1.222 1.222 0 0 1-1.173 1.563h-13.9l-2.859 10.656a1.222 1.222 0 0 0 1.18 1.538z");
}

.imaynn-qj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.066 5.5c-6.85 0-12.402 5.553-12.402 12.403s5.552 12.403 12.402 12.403l-3.205-11.05a1.222 1.222 0 0 1 1.173-1.562h13.9l2.859-10.656a1.222 1.222 0 0 0-1.18-1.538z");
}
</style><path class="imaynn-qj"/><path class="ia0yk9hsu"/>`,
		"fallback": "arcticons:studocu",
	});
}

export default Component;
