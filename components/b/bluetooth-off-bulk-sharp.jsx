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

.dkinbzx4v {
  d: path("M11 4a1.002 1.002 0 0 1 1.707-.707l4 4a1 1 0 0 1 0 1.414l-1 1a.999.999 0 1 1-1.414-1.414L14.586 8l-1.65-1.649A.999.999 0 0 1 11 6Zm.293 7.293A1 1 0 0 1 13 12v5.586l2.293-2.293a.999.999 0 1 1 1.414 1.414l-4 4A1 1 0 0 1 11 20v-5.586l-2.293 2.293a.999.999 0 1 1-1.414-1.414Z");
}

.m29qabboo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-20-20a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="m29qabboo"/><path class="dkinbzx4v"/></g>`,
		"fallback": "coolicons:bluetooth-off-bulk-sharp",
	});
}

export default Component;
