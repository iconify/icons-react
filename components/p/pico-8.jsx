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
		"content": `<style>.sx4s_7_0b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.7 20.3v-7.4h-7.4v7.4h-7.4v7.4h7.4v7.4h7.4v-7.4h7.4v-7.4z");
}

.t5cecqpwu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.9 27.7h7.4v7.4h-7.4zm7.4 7.4h7.4v7.4h-7.4zm-7.4-22.2h7.4v7.4h-7.4zm-7.4 7.4h7.4v7.4H5.5zm29.6 0h-7.4v-7.4h7.4zm-7.4-7.4h-7.4V5.5h7.4zm7.4 22.2h-7.4v-7.4h7.4zm7.4-7.4h-7.4v-7.4h7.4z");
}
</style><path class="sx4s_7_0b"/><path class="t5cecqpwu"/>`,
		"fallback": "arcticons:pico-8",
	});
}

export default Component;
