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
		"content": `<style>.cu0a30bpg {
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.g52iejb_u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-2 9v-2a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2a2 2 0 0 1-2 2v4a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-4a2 2 0 0 1-2-2");
}
</style><g class="cuyn6tgcc"><path class="g52iejb_u"/><path class="cu0a30bpg"/></g>`,
		"fallback": "coolicons:man-bulk",
	});
}

export default Component;
