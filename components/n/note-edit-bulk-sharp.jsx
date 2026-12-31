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

.ngb0ribdk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 12v3a3 3 0 0 0 3 3h3c.797 0 1.558-.315 2.12-.879l5.173-5.171a1 1 0 0 1 1.707.707V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7.343a1.002 1.002 0 0 1 .707 1.707L6.879 9.879A3 3 0 0 0 6 12");
}

.o-u2efu9j {
  d: path("M8 12c0-.265.105-.52.293-.707l9-9a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-3 3v.001l-6 5.999A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="ngb0ribdk"/><path class="o-u2efu9j"/></g>`,
		"fallback": "coolicons:note-edit-bulk-sharp",
	});
}

export default Component;
