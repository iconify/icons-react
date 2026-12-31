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
		"content": `<style>.cezklj1no {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.375 9.781L7.156 6.406A1.896 1.896 0 0 1 7 3.586l1-1A2 2 0 0 1 9.414 2h5.172A2 2 0 0 1 16 2.586l1 1a1.894 1.894 0 0 1-.156 2.82l-4.219 3.375a1 1 0 0 1-1.25 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.zf9xzac-w {
  d: path("M5.551 12.275a7 7 0 0 1 9.173-3.723a7 7 0 0 1 3.724 9.172a7 7 0 0 1-12.897-5.449m1.842 4.671a5 5 0 1 0 9.212-3.892a5 5 0 0 0-9.212 3.892");
}
</style><g class="cuyn6tgcc"><path class="cezklj1no"/><path class="zf9xzac-w"/></g>`,
		"fallback": "coolicons:ring-bulk-round",
	});
}

export default Component;
