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

.t465w_b-w {
  d: path("M15 10v-.002A1 1 0 0 0 14 9a1 1 0 0 1 0-2h.001c.799 0 1.558.313 2.12.879A2.97 2.97 0 0 1 17 10a1 1 0 0 1-2 0m-5.302 6.985a2.97 2.97 0 0 1-1.819-.864A2.98 2.98 0 0 1 7 14a1 1 0 0 1 2 0c0 .268.108.525.299.713A.96.96 0 0 0 10 15a1 1 0 0 1 0 2q-.151 0-.302-.015");
}

.uwb6f0vfr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm11 11a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="uwb6f0vfr"/><path class="t465w_b-w"/></g>`,
		"fallback": "coolicons:send-to-back-bulk-round",
	});
}

export default Component;
