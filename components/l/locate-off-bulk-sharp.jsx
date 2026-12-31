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

.em57w9skn {
  d: path("M1.293 2.707a.999.999 0 1 1 1.414-1.414l20 20a.999.999 0 1 1-1.414 1.414Z");
}

.ytw0387dz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.798 13.555L8.876 4.633A8 8 0 0 1 11 4.061V3a1 1 0 0 1 2 0v1.061A8.015 8.015 0 0 1 19.939 11H21a1 1 0 0 1 0 2h-1.061a8 8 0 0 1-.572 2.124ZM6.343 6.343l11.314 11.314A7.98 7.98 0 0 1 13 19.939V21a1 1 0 0 1-2 0v-1.061A8.015 8.015 0 0 1 4.061 13H3a1 1 0 0 1 0-2h1.061a7.97 7.97 0 0 1 2.282-4.657");
}
</style><g class="cuyn6tgcc"><path class="ytw0387dz"/><path class="em57w9skn"/></g>`,
		"fallback": "coolicons:locate-off-bulk-sharp",
	});
}

export default Component;
