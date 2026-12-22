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
		"content": `<style>.c9l9p-iuj {
  d: path("M15.979 12.122a1 1 0 0 1 0 1.756l-5.5 3A1 1 0 0 1 9 16v-6a1 1 0 0 1 1.479-.878ZM11 11.685v2.63L13.412 13Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ub4z9ebsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 3c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="ub4z9ebsg"/><path class="c9l9p-iuj"/></g>`,
		"fallback": "coolicons:folder-play-bulk-sharp",
	});
}

export default Component;
