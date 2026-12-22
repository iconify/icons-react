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
		"content": `<style>.awo3odbam {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H19a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.cuyn6tgcc {
  fill: currentColor;
}

.u09o4mg7s {
  d: path("M15.492 11.264a2 2 0 0 1 0 3.472l-3.5 2A2 2 0 0 1 9 15v-4a2.002 2.002 0 0 1 2.992-1.736ZM11 15l3.5-2l-3.5-2Z");
}
</style><g class="cuyn6tgcc"><path class="awo3odbam"/><path class="u09o4mg7s"/></g>`,
		"fallback": "coolicons:folder-play-bulk",
	});
}

export default Component;
