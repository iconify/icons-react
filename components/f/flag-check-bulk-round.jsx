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
		"content": `<style>.b3-5qjbja {
  d: path("M9.707 9.293L11 10.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a.999.999 0 1 1 1.414-1.414M3 21v-5a1 1 0 0 1 2 0v5a1 1 0 0 1-2 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.dlqnp1ble {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 16V4c0-.379.214-.725.553-.894a8.9 8.9 0 0 1 4.706-.947c.706.05 1.405.176 2.092.341c1.268.306 2.498.75 3.766 1.055c1.162.28 2.351.42 3.537.2a7.2 7.2 0 0 0 1.899-.649A1 1 0 0 1 21 4v12a1 1 0 0 1-.553.894a8.9 8.9 0 0 1-4.706.947a13 13 0 0 1-2.092-.341c-1.268-.306-2.498-.75-3.766-1.055c-1.162-.28-2.351-.42-3.537-.2a7.2 7.2 0 0 0-1.899.649A1 1 0 0 1 3 16");
}
</style><g class="cuyn6tgcc"><path class="dlqnp1ble"/><path class="b3-5qjbja"/></g>`,
		"fallback": "coolicons:flag-check-bulk-round",
	});
}

export default Component;
