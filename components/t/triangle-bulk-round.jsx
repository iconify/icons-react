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

.lsxhw2bwk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.84 5.153l5.5 9A4.5 4.5 0 0 1 17.5 21h-11a4.5 4.5 0 0 1-3.84-6.847l5.5-9a4.502 4.502 0 0 1 7.68 0");
}

.ywiovrbni {
  d: path("M21.34 14.153A4.5 4.5 0 0 1 17.5 21h-11a4.5 4.5 0 0 1-3.84-6.847l5.5-9a4.502 4.502 0 0 1 7.68 0ZM9.867 6.196l-5.5 9A2.498 2.498 0 0 0 6.5 19h11a2.499 2.499 0 0 0 2.133-3.804l-5.5-9a2.5 2.5 0 0 0-4.266 0");
}
</style><g class="cuyn6tgcc"><path class="lsxhw2bwk"/><path class="ywiovrbni"/></g>`,
		"fallback": "coolicons:triangle-bulk-round",
	});
}

export default Component;
