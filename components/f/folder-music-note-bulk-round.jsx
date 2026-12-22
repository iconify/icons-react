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

.n547-kyso {
  d: path("M13 15a2 2 0 1 1-2-2v-3a1.002 1.002 0 0 1 1.316-.949l3 1a1.001 1.001 0 0 1-.632 1.898L13 11.387Z");
}
</style><g class="cuyn6tgcc"><path class="a2axkab4k"/><path class="n547-kyso"/></g>`,
		"fallback": "coolicons:folder-music-note-bulk-round",
	});
}

export default Component;
