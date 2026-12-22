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

.hh27xrbce {
  d: path("M14 5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-2 5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-2 5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}

.huehz0upv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18 13.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 15l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 16.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 15l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="huehz0upv"/><path class="hh27xrbce"/></g>`,
		"fallback": "coolicons:list-close-bulk-sharp",
	});
}

export default Component;
