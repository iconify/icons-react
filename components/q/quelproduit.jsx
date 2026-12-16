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
		"content": `<style>.s4at_rbja {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.495 5.301h8.09v37h-8.09zm12.485 0h7.147v37H17.98zm11.542 0h4.666v37h-4.666zm11.786 0v37");
}
</style><path class="s4at_rbja"/>`,
		"fallback": "arcticons:quelproduit",
	});
}

export default Component;
