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
		"content": `<style>.goaatzjrl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.71 6.965h13.888c9.16 0 16.598 7.437 16.598 16.598v.56c0 9.161-7.437 16.599-16.598 16.599H9.71z");
}

.r89e4rg0i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 14.197V6.965m0 26.838v6.919");
}

.t7d69jkvi {
  cx: 24px;
  cy: 24px;
  r: 9.803px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="goaatzjrl"/><circle class="t7d69jkvi"/><path class="r89e4rg0i"/>`,
		"fallback": "arcticons:droiddeck",
	});
}

export default Component;
