import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.evhzcpbar {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9.336 6.093l1.322-2.646a1.5 1.5 0 0 1 2.684 0l2.318 4.637l5.491.785A1.499 1.499 0 0 1 22 11.414l-3.672 3.672Zm9.481 13.724l.005.032a1.509 1.509 0 0 1-2.164 1.598L12 19.118l-4.658 2.329a1.508 1.508 0 0 1-2.164-1.598l.751-4.506L2 11.414a1.499 1.499 0 0 1 .849-2.545l4.392-.628Z");
}

.popaz21gp {
  d: path("M1.293 3.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414Z");
}
</style><g class="cuyn6tgcc"><path class="evhzcpbar"/><path class="popaz21gp"/></g>`,
		"fallback": "coolicons:star-off-bulk-round",
	});
}

export default Component;
