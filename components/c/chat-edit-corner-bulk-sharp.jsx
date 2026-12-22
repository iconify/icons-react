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

.hsmh_obiy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.125 11.875a3.006 3.006 0 0 0-4.25 0l-4 4a2.96 2.96 0 0 0-.785 1.375a1 1 0 0 1-.968.75H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v8.336a1.002 1.002 0 0 1-1.707.707Z");
}

.zb7jyvovn {
  d: path("M13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="hsmh_obiy"/><path class="zb7jyvovn"/></g>`,
		"fallback": "coolicons:chat-edit-corner-bulk-sharp",
	});
}

export default Component;
