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
		"content": `<style>.krhasacwv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 8.074a27.2 27.2 0 0 1 8.785 0A27.2 27.2 0 0 1 24 11.678v27.37a27.2 27.2 0 0 0-8.025-3.267A27.3 27.3 0 0 0 5.5 35.443zm37 0a27.2 27.2 0 0 0-8.785 0A27.2 27.2 0 0 0 24 11.678v27.37a27.2 27.2 0 0 1 8.026-3.267a27.3 27.3 0 0 1 10.474-.338z");
}
</style><path class="krhasacwv"/>`,
		"fallback": "arcticons:librerax",
	});
}

export default Component;
