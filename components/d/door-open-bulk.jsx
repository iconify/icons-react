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

.jkvco2ate {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 22a1 1 0 0 1-1-1V6.562a3 3 0 0 1 2.272-2.911l5.515-1.379A1.783 1.783 0 0 1 15 4v17a1 1 0 0 1-1 1Z");
}

.smbc5nd_b {
  d: path("M14 4h2a3 3 0 0 1 3 3v13h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7c0-.268-.108-.525-.299-.713A.96.96 0 0 0 16 6h-1v15a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h10V5a1 1 0 0 1 1-1m-4 7h.01a1 1 0 0 1 0 2H10a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="jkvco2ate"/><path class="smbc5nd_b"/></g>`,
		"fallback": "coolicons:door-open-bulk",
	});
}

export default Component;
