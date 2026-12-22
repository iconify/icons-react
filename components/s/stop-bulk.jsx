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

.iu1c4_35k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z");
}

.vr9vsma6i {
  d: path("M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3M6 17a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H7a.997.997 0 0 0-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="iu1c4_35k"/><path class="vr9vsma6i"/></g>`,
		"fallback": "coolicons:stop-bulk",
	});
}

export default Component;
