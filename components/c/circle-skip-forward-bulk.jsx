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

.nxueqkbnu {
  d: path("m10.414 8.586l2 2a2 2 0 0 1 0 2.828l-2 2A2 2 0 0 1 7 14v-4a2 2 0 0 1 3.414-1.414M17 15a1 1 0 0 1-2 0V9a1 1 0 0 1 2 0Zm-8-5v4l2-2Z");
}

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="nxueqkbnu"/></g>`,
		"fallback": "coolicons:circle-skip-forward-bulk",
	});
}

export default Component;
