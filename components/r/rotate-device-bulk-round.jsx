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
		"content": `<style>.a8b8mfbcd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.707 14.707l-2.4 2.4a3.263 3.263 0 0 1-4.614 0l-.8-.8a3.263 3.263 0 0 1 0-4.614l4.8-4.8a3.263 3.263 0 0 1 4.614 0l.8.8a3.263 3.263 0 0 1 0 4.614Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.gmp4-5b4c {
  d: path("M4.378 5H3a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V6.183a8 8 0 0 0-.958 1.341a7.9 7.9 0 0 0-1.044 3.531a1 1 0 1 1-1.996-.11a9.9 9.9 0 0 1 1.304-4.413Q3.771 5.716 4.378 5m15.244 14H21a1 1 0 0 1 0 2h-4.004A1 1 0 0 1 16 20v-4a1 1 0 0 1 2 0v1.817a8 8 0 0 0 .958-1.341a7.9 7.9 0 0 0 1.044-3.531a1 1 0 1 1 1.996.11a9.9 9.9 0 0 1-1.304 4.413A10 10 0 0 1 19.622 19");
}
</style><g class="cuyn6tgcc"><path class="a8b8mfbcd"/><path class="gmp4-5b4c"/></g>`,
		"fallback": "coolicons:rotate-device-bulk-round",
	});
}

export default Component;
