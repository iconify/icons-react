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

.h-x0ow4_p {
  d: path("M10 6h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2");
}

.ote_pgkfx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.553 4.342A1.618 1.618 0 0 1 9 2h6a1.616 1.616 0 0 1 1.447 2.342L15.08 7.077l2.673 8.02c.24.719.053 1.511-.483 2.047L13.414 21a2 2 0 0 1-2.828 0L6.73 17.144a2 2 0 0 1-.483-2.047l2.673-8.02Z");
}
</style><g class="cuyn6tgcc"><path class="ote_pgkfx"/><path class="h-x0ow4_p"/></g>`,
		"fallback": "coolicons:tie-bulk",
	});
}

export default Component;
