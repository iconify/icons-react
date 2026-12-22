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

.t6hrglysc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 10a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z");
}

.z7onj0mqw {
  d: path("m12.724 2.058l6.864 1.373a3 3 0 0 1 2.354 3.53l-1.765 8.825a3 3 0 0 1-1.794 2.184a1 1 0 0 1-.766-1.848c.309-.128.533-.401.599-.728l1.765-8.825a1 1 0 0 0-.785-1.177l-6.864-1.373a1 1 0 0 0-1.062.481a1 1 0 0 1-1.732-1a3 3 0 0 1 3.186-1.442");
}
</style><g class="cuyn6tgcc"><path class="t6hrglysc"/><path class="z7onj0mqw"/></g>`,
		"fallback": "coolicons:cards-bulk",
	});
}

export default Component;
