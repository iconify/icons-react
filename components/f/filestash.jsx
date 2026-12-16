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
		"content": `<style>.eosesfbnr {
  cx: 15.75px;
  cy: 28.25px;
  r: 8.25px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.t_k0exbtj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 28.25a8.25 8.25 0 1 1 8.25 8.25");
}

.t8emq75ws {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.75 19.75a8.25 8.25 0 0 1 16.5 0m0 16.75h-16.5");
}
</style><circle class="eosesfbnr"/><path class="t_k0exbtj"/><path class="t8emq75ws"/>`,
		"fallback": "arcticons:filestash",
	});
}

export default Component;
