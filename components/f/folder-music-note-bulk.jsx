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

.n547-kyso {
  d: path("M13 15a2 2 0 1 1-2-2v-3a1.002 1.002 0 0 1 1.316-.949l3 1a1.001 1.001 0 0 1-.632 1.898L13 11.387Z");
}
</style><g class="cuyn6tgcc"><path class="awo3odbam"/><path class="n547-kyso"/></g>`,
		"fallback": "coolicons:folder-music-note-bulk",
	});
}

export default Component;
