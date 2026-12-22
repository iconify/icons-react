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

.l14y45g0b {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 8h8c1.329 0 2.596.522 3.534 1.463c.458.455.822.995 1.072 1.589A4.9 4.9 0 0 1 21 13a1 1 0 0 1-1 1h-5a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}

.wt2ym8g3i {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m-2 9h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="l14y45g0b"/><path class="wt2ym8g3i"/></g>`,
		"fallback": "coolicons:lock-minus-corner-bulk-round",
	});
}

export default Component;
