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

.ub4z9ebsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 3c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z");
}

.ub4zejbqu {
  d: path("M6.158 9.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m.135 4.072a1 1 0 0 1 1.414 0L10 15.586l4.293-4.293a1 1 0 0 1 1.414 0l6 6a.999.999 0 1 1-1.414 1.414L15 13.414l-4.293 4.293a1 1 0 0 1-1.414 0L7 15.414l-3.293 3.293a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="ub4z9ebsg"/><path class="ub4zejbqu"/></g>`,
		"fallback": "coolicons:folder-image-bulk-sharp",
	});
}

export default Component;
