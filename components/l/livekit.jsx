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
		"content": `<style>.g2wj9jbhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.i893-ghdj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11 11.25v25.5l15.5.25v-5.75H16v-20z");
}

.j7efnlbfi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.5 21.5h5v5h-5zm5 5h5v5h-5zm5 5h5v5h-5zm-5-15h5v5h-5zm5-5h5v5h-5z");
}
</style><path class="g2wj9jbhp"/><path class="j7efnlbfi"/><path class="i893-ghdj"/>`,
		"fallback": "arcticons:livekit",
	});
}

export default Component;
