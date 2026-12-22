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
		"content": `<style>.bg779nbtj {
  d: path("M9 7a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm13 4v3c0 1.27-.803 2.405-2 2.829V19h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h4v-3a1 1 0 0 1 2 0v3h9v-2.171A3 3 0 0 1 16 14v-3a3 3 0 1 1 6 0m-2 3v-3a1 1 0 0 0-2 0v3a1 1 0 0 0 2 0M9 11a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.gy0tkibrs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 21H3a1 1 0 0 1-1-1V8a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v12a1 1 0 0 1-1 1m3-10a3 3 0 1 1 6 0v3a3 3 0 1 1-6 0Z");
}
</style><g class="cuyn6tgcc"><path class="gy0tkibrs"/><path class="bg779nbtj"/></g>`,
		"fallback": "coolicons:building-tree-bulk-round",
	});
}

export default Component;
