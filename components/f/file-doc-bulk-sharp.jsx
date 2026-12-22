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

.f_50l0k8k {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414ZM4 14c2.555.001 3.999 1.445 4 4c-.001 2.555-1.445 3.999-4 4H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm11 3v2a3 3 0 1 1-6 0v-2a3 3 0 1 1 6 0m3 0v2c0 .548.452.994 1 1h2a1 1 0 0 1 0 2h-2a3.01 3.01 0 0 1-3-3v-2a3.01 3.01 0 0 1 3-3h2a1 1 0 0 1 0 2h-2a1.01 1.01 0 0 0-1 1M4 16v4c1.441 0 2-.559 2-2s-.559-2-2-2m9 3v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}

.lu_7d_vcm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="lu_7d_vcm"/><path class="f_50l0k8k"/></g>`,
		"fallback": "coolicons:file-doc-bulk-sharp",
	});
}

export default Component;
