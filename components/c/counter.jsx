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
		"content": `<style>.b21j2xbed {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.497 8.5A17 17 0 1 1 8.502 25.495h17z");
}

.imkg88fpq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.497 22.5c-9.389 0-17-7.611-17-17h17z");
}
</style><path class="b21j2xbed"/><path class="imkg88fpq"/>`,
		"fallback": "arcticons:counter",
	});
}

export default Component;
