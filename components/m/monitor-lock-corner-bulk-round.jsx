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

.cx6nc7btb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 3h8a5 5 0 0 1 5 5v2.337a1 1 0 0 1-1.333.943a4.94 4.94 0 0 0-2.287-.248a4.95 4.95 0 0 0-2.157.8a4.95 4.95 0 0 0-1.569 1.683a5 5 0 0 0-.656 2.209a1 1 0 0 1-.161.489a5.3 5.3 0 0 0-.558 1.122a1 1 0 0 1-.942.665H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5");
}

.h59-i9ctk {
  d: path("M19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0ZM6 19h3a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="cx6nc7btb"/><path class="h59-i9ctk"/></g>`,
		"fallback": "coolicons:monitor-lock-corner-bulk-round",
	});
}

export default Component;
