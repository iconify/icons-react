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
		"content": `<style>.av4xyibpt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 22H4a1 1 0 0 1-1-1V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v14a1 1 0 0 1-1 1");
}

.cuyn6tgcc {
  fill: currentColor;
}

.y4d0dkb1c {
  d: path("M3 22a1 1 0 0 1 0-2h4v-5a5 5 0 0 1 10 0v5h4a1 1 0 0 1 0 2Zm12-2v-5a3 3 0 1 0-6 0v5Z");
}
</style><g class="cuyn6tgcc"><path class="av4xyibpt"/><path class="y4d0dkb1c"/></g>`,
		"fallback": "coolicons:building-arch-bulk",
	});
}

export default Component;
