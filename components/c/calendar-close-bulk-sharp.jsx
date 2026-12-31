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

.mu3yaz40y {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm3 3a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm-9.293 5.293L12 14.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L13.414 16l1.293 1.293a.999.999 0 1 1-1.414 1.414L12 17.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L10.586 16l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}

.xltx4b_7e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 4h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="xltx4b_7e"/><path class="mu3yaz40y"/></g>`,
		"fallback": "coolicons:calendar-close-bulk-sharp",
	});
}

export default Component;
