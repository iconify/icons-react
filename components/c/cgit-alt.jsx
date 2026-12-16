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
		"content": `<style>.ennwqzb9s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34 14c0-3.324-1.784-6-4-6H18c-2.216 0-4 2.676-4 6v9c0 3.324 1.784 6 4 6h13m3 5c0 3.324-1.784 6-4 6H18c-2.216 0-4-2.676-4-6");
}

.kvzyq2beq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31 34c0 3.324-4 3-4 3h-6s-4 .324-4-3m0-20c0-3.324 4-3 4-3h6s4-.324 4 3m3 20V23m-3 11v-5m0-14h3m-3 8c0 3.324-4 3-4 3h-6s-4 .324-4-3m14-1.01l3 .01m-17 1v-9m-3 20h3m14-20v1m3-1v1m0 7v1m-3-1.01V23");
}
</style><path class="ennwqzb9s"/><path class="kvzyq2beq"/>`,
		"fallback": "arcticons:cgit-alt",
	});
}

export default Component;
