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

.hjfyr2buj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.322 4.615l6.342 5.638a1 1 0 0 1 .334.688a1 1 0 0 1-.251.723l-.013.015a1 1 0 0 1-1.412.083L20 11.476V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5v-5.524l-.322.286a1 1 0 0 1-1.412-.083l-.013-.015a1 1 0 0 1 .083-1.411l6.342-5.638a5 5 0 0 1 6.644 0");
}

.u9cnld-ny {
  d: path("M16 3a1 1 0 0 1 2 0v4.444a1 1 0 1 1-2 0Zm3 7a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2ZM9 18a3 3 0 1 1 6 0v3a1 1 0 0 1-2 0v-3a1 1 0 0 0-2 0v3a1 1 0 0 1-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="hjfyr2buj"/><path class="u9cnld-ny"/></g>`,
		"fallback": "coolicons:cabin-alt-bulk-round",
	});
}

export default Component;
