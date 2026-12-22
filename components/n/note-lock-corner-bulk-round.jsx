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

.v5y5mmb1r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.077 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2.337a1 1 0 0 1-1.333.943a4.94 4.94 0 0 0-2.287-.248a5 5 0 0 0-3.726 2.483a5 5 0 0 0-.656 2.209a1 1 0 0 1-.164.494a5.05 5.05 0 0 0-.771 3.617a.998.998 0 0 1-.986 1.165");
}

.vg1w00b1m {
  d: path("M15 16.764V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236M17 16h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="v5y5mmb1r"/><path class="vg1w00b1m"/></g>`,
		"fallback": "coolicons:note-lock-corner-bulk-round",
	});
}

export default Component;
