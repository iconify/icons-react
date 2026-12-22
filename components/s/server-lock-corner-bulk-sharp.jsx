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

.lzkwyxb2o {
  d: path("M8 7a1 1 0 1 1-2 0a1 1 0 0 1 2 0m13 9a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0m-2 0a1 1 0 0 0-2 0ZM8 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0");
}

.q6rlg1b0z {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m9 14v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.337a1 1 0 0 1 1 1a1.03 1.03 0 0 1-.339.759A3 3 0 0 0 12 17");
}
</style><g class="cuyn6tgcc"><path class="q6rlg1b0z"/><path class="lzkwyxb2o"/></g>`,
		"fallback": "coolicons:server-lock-corner-bulk-sharp",
	});
}

export default Component;
