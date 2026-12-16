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
		"content": `<style>.dsaarnb1m {
  fill: currentColor;
  d: path("M25.75 13a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}

.g2wj9jbhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.hn56w_5qr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20 27.25c0 1.108-1.338 2-3 2h-4c-1.662 0-3-.892-3-2v-8c0-1.108 1.338-2 3-2h4c1.662 0 3 .892 3 2v2m0 12c0 1.108-1.338 2-3 2h-4c-1.662 0-3-.892-3-2m10 0v-7m5-9v12m6-15v13.5m-2-10.5h9m0 10.5c0 1.385-1.115 2.5-2.5 2.5h-2a2.495 2.495 0 0 1-2.5-2.5");
}
</style><path class="hn56w_5qr"/><path class="dsaarnb1m"/><path class="g2wj9jbhp"/>`,
		"fallback": "arcticons:cgit",
	});
}

export default Component;
