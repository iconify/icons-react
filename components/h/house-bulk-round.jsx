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

.o3cwdvb-i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 22H8a5 5 0 0 1-5-5v-5.185a5 5 0 0 1 1.707-3.763l4-3.5a5 5 0 0 1 6.586 0l4 3.5A5 5 0 0 1 21 11.815V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22");
}

.yku7e2bnd {
  d: path("M8 22a5 5 0 0 1-5-5v-5.185a5 5 0 0 1 1.707-3.763l4-3.5a5 5 0 0 1 6.586 0l4 3.5A5 5 0 0 1 21 11.815V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22Zm8-2a3 3 0 0 0 3-3v-5.185a3 3 0 0 0-1.024-2.258l-4-3.5a3 3 0 0 0-3.952 0l-4 3.5A3 3 0 0 0 5 11.815V17a3 3 0 0 0 3 3Z");
}
</style><g class="cuyn6tgcc"><path class="o3cwdvb-i"/><path class="yku7e2bnd"/></g>`,
		"fallback": "coolicons:house-bulk-round",
	});
}

export default Component;
