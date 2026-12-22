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
		"content": `<style>.b1603n8go {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m9.543 3.428l10 6a2.998 2.998 0 0 1 0 5.144l-10 6A2.998 2.998 0 0 1 5 18V6a3 3 0 0 1 4.543-2.572");
}

.cuyn6tgcc {
  fill: currentColor;
}

.knjjzs7yl {
  d: path("M19.543 9.428a2.998 2.998 0 0 1 0 5.144l-10 6A2.998 2.998 0 0 1 5 18V6a3 3 0 0 1 4.543-2.572ZM7 6v12a1 1 0 0 0 1.514.857l10-6a.997.997 0 0 0 0-1.714l-10-6A.997.997 0 0 0 7 6");
}
</style><g class="cuyn6tgcc"><path class="b1603n8go"/><path class="knjjzs7yl"/></g>`,
		"fallback": "coolicons:play-bulk",
	});
}

export default Component;
