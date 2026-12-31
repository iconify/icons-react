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

.fk5591bgi {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.65 18.407L7.243 4H19a3 3 0 0 1 3 3v10c0 .49-.12.974-.35 1.407M18 19l1 1H5a3 3 0 0 1-3-3V7c0-1.047.544-2.018 1.438-2.562Z");
}

.y5txzdbfl {
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L13.586 16H8a1 1 0 0 1 0-2h3.586L1.293 3.707a.999.999 0 1 1 1.414-1.414M15.01 8a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2Zm3 0a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Zm-12 3a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2Zm12 0a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="fk5591bgi"/><path class="y5txzdbfl"/></g>`,
		"fallback": "coolicons:keyboard-off-bulk",
	});
}

export default Component;
