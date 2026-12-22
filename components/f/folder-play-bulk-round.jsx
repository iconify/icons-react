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
		"content": `<style>.a2axkab4k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H17a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.cuyn6tgcc {
  fill: currentColor;
}

.u09o4mg7s {
  d: path("M15.492 11.264a2 2 0 0 1 0 3.472l-3.5 2A2 2 0 0 1 9 15v-4a2.002 2.002 0 0 1 2.992-1.736ZM11 15l3.5-2l-3.5-2Z");
}
</style><g class="cuyn6tgcc"><path class="a2axkab4k"/><path class="u09o4mg7s"/></g>`,
		"fallback": "coolicons:folder-play-bulk-round",
	});
}

export default Component;
