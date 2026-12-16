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
		"content": `<style>.fv79bdxus {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.211 22.5a3.99 3.99 0 0 0-3.71-2.5h-9a3.99 3.99 0 0 0-4 4a3.99 3.99 0 0 0 4 4h9a3.99 3.99 0 0 0 3.71-2.5m3.578-3a3.99 3.99 0 0 1 3.71-2.5h9a3.99 3.99 0 0 1 4 4a3.99 3.99 0 0 1-4 4h-9a3.99 3.99 0 0 1-3.71-2.5M15.5 24h17");
}
</style><path class="fv79bdxus"/>`,
		"fallback": "arcticons:yourls",
	});
}

export default Component;
