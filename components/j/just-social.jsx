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
		"content": `<style>.zmcrt0bhb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m11 27.25l19.5-19.5l13 13L24 40.25L4.5 20.75l13-13L37 27.25m-26-13l19.5 19.5m6.5-19.5l-19.5 19.5");
}
</style><path class="zmcrt0bhb"/>`,
		"fallback": "arcticons:just-social",
	});
}

export default Component;
