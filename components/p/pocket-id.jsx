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
		"content": `<style>.acptufbjc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.75 23.098a3 3 0 1 1 3 0");
}

.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nx882gbmt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.25 11a9.5 9.5 0 0 1 3.405 18.369m0 0l-1.904-6.27m-3.001-.001L20.75 37");
}

.py0zt9b7z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.75 37h-6.5V11h10");
}
</style><circle class="cpk0fnbgt"/><path class="py0zt9b7z"/><path class="acptufbjc"/><path class="nx882gbmt"/>`,
		"fallback": "arcticons:pocket-id",
	});
}

export default Component;
