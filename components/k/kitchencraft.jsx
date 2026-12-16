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
		"content": `<style>.gg458jtlu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M39.395 31.269v-4.154h-2.053v-4.154H35.29v-2.077h-2.053v-2.076h-4.105V16.73H18.869v2.077h-4.105v2.076H12.71v2.077h-2.05v4.154H8.606v4.154m-4.106.001h39v4.154h-2.052V37.5H6.553v-2.077H4.5z");
}

.t6js33bgd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.816 22.962v2.077h-2.052v2.077h4.105v-2.077h2.052v-2.077zm10.264-6.231v-2.077h2.052v-2.077h-2.053V10.5h-6.158v2.077H18.87v2.077h2.052v2.077");
}
</style><path class="t6js33bgd"/><path class="gg458jtlu"/>`,
		"fallback": "arcticons:kitchencraft",
	});
}

export default Component;
