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

.oy0ff6-fi {
  d: path("M11.158 7.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-4.865 4.072a2.415 2.415 0 0 1 3.414 0l2.672 2.672a.999.999 0 1 1-1.414 1.414l-2.672-2.672a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414ZM13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}

.v1gkvsahw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v6.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="v1gkvsahw"/><path class="oy0ff6-fi"/></g>`,
		"fallback": "coolicons:image-edit-corner-bulk",
	});
}

export default Component;
