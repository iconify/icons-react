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
		"content": `<style>.kqvc4-_mb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42 18v12H30M6 30V18h12m0 0h12v12H18zM30 6h12v12H30zM6 30h12v12H6zm12-12V6h12m0 24v12H18");
}
</style><path class="kqvc4-_mb"/>`,
		"fallback": "arcticons:sendgrid",
	});
}

export default Component;
