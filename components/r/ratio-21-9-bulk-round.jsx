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

.nchg0thkb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7");
}

.ripfc3neb {
  d: path("M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7m0 8h10a3 3 0 1 0 0-6H7a3 3 0 1 0 0 6");
}
</style><g class="cuyn6tgcc"><path class="nchg0thkb"/><path class="ripfc3neb"/></g>`,
		"fallback": "coolicons:ratio-21-9-bulk-round",
	});
}

export default Component;
