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
		"content": `<style>.avsdgfbib {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7 4a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1v5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-5H8a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z");
}

.cu0a30bpg {
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="avsdgfbib"/><path class="cu0a30bpg"/></g>`,
		"fallback": "coolicons:man-bulk-sharp",
	});
}

export default Component;
