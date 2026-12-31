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
		"content": `<style>.bwooc4srg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 3a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.j51qonb1r {
  d: path("M3 7h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m5 9c0-.265.105-.52.293-.707L11.586 12a2 2 0 0 1 2.828 0l.586.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 11 19H9a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="bwooc4srg"/><path class="j51qonb1r"/></g>`,
		"fallback": "coolicons:window-edit-bulk",
	});
}

export default Component;
