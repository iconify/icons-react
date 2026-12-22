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
		"content": `<style>.b52pv4kmf {
  d: path("M11.158 7.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-5.865 5.072a3.83 3.83 0 0 1 5.414 0l1.672 1.672a.999.999 0 1 1-1.414 1.414l-1.672-1.672a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414ZM13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.md7ytduux {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v4.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="md7ytduux"/><path class="b52pv4kmf"/></g>`,
		"fallback": "coolicons:image-edit-corner-bulk-round",
	});
}

export default Component;
