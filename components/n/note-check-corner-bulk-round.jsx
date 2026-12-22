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

.ick6313bi {
  d: path("m17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}

.yg-bhvb4e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18.875 13.875l-1.293 1.293a1 1 0 0 1-1.175.177a3.005 3.005 0 0 0-4.01 4.156A1 1 0 0 1 11.53 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v4.122a1 1 0 0 1-.75.968a2.96 2.96 0 0 0-1.375.785");
}
</style><g class="cuyn6tgcc"><path class="yg-bhvb4e"/><path class="ick6313bi"/></g>`,
		"fallback": "coolicons:note-check-corner-bulk-round",
	});
}

export default Component;
