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

.pac7s6syh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m7.111 3.316l10.41 3.47a2.657 2.657 0 0 1 .349 4.897l-3.23 1.615a3 3 0 0 0-1.342 1.342l-1.615 3.23a2.657 2.657 0 0 1-4.897-.349l-3.47-10.41a3 3 0 0 1 3.795-3.795");
}

.vpo1dfbaq {
  d: path("M17.521 6.786a2.657 2.657 0 0 1 .349 4.897l-3.23 1.615a3 3 0 0 0-1.342 1.342l-1.615 3.23a2.657 2.657 0 0 1-4.897-.349l-3.47-10.41a3 3 0 0 1 3.795-3.795ZM6.479 5.214a1 1 0 0 0-1.265 1.265l3.47 10.41a.657.657 0 0 0 1.21.086l1.615-3.23a5 5 0 0 1 2.236-2.236l3.23-1.615a.657.657 0 0 0-.086-1.21Z");
}
</style><g class="cuyn6tgcc"><path class="pac7s6syh"/><path class="vpo1dfbaq"/></g>`,
		"fallback": "coolicons:navigation-bulk-round",
	});
}

export default Component;
