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

.mb0rphwfe {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 6h2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-2a1 1 0 0 1 1-1h8a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1");
}

.rbxbze0ua {
  d: path("M5 2h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="mb0rphwfe"/><path class="rbxbze0ua"/></g>`,
		"fallback": "coolicons:drop-shadow-bulk",
	});
}

export default Component;
