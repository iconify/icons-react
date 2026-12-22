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

.llphopbbd {
  d: path("m4.336 8.475l4.342-3.86a5 5 0 0 1 6.644 0l6.342 5.638a.997.997 0 0 1-.349 1.696a1 1 0 0 1-.979-.202L20 11.449V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5v-5.551l-.336.298a.999.999 0 1 1-1.328-1.494ZM6 9.671V17a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9.671L13.993 6.11a3 3 0 0 0-3.986 0Z");
}
</style><g class="cuyn6tgcc"><path class="hjfyr2buj"/><path class="llphopbbd"/></g>`,
		"fallback": "coolicons:house-alt-3-bulk-round",
	});
}

export default Component;
