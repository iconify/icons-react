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
		"content": `<style>.e5ngn63jp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m9.608 15.44l10.916 2.659l-5.458.699z");
}

.x4-3lfbbx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.456 31.301h3.079l2.566 1.913l1.866-1.587l1.446 2.613l2.1-.7l1.469 2.922l-1.633 2.513L43.5 9.025h-39l28.457 4.385l-11.622 17.891l-2.863 1.306l-1.59-1.442l-2.469 3.075");
}
</style><path class="e5ngn63jp"/><path class="x4-3lfbbx"/>`,
		"fallback": "arcticons:gymshark",
	});
}

export default Component;
