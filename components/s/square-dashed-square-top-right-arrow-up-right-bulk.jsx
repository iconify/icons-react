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
		"content": `<style>.a02ihph4h {
  d: path("M5 2h1a1 1 0 0 1 0 2H5a.997.997 0 0 0-1 1v1a1 1 0 0 1-2 0V5a3 3 0 0 1 3-3m6 3a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3Zm2 0v5a.997.997 0 0 0 1 1h5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-5a.997.997 0 0 0-1 1m-3 14a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H5a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1Zm9 3h-1a1 1 0 0 1 0-2h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 2 0v1a3 3 0 0 1-3 3");
}

.cuyn6tgcc {
  fill: currentColor;
}

.psr4lvbph {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="psr4lvbph"/><path class="a02ihph4h"/></g>`,
		"fallback": "coolicons:square-dashed-square-top-right-arrow-up-right-bulk",
	});
}

export default Component;
