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

.gdn3evbij {
  d: path("M4 7a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0v1h16V3a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V6H4Zm3 4h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m0 4h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2");
}

.l0r_w9bbb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="l0r_w9bbb"/><path class="gdn3evbij"/></g>`,
		"fallback": "coolicons:towel-bulk",
	});
}

export default Component;
