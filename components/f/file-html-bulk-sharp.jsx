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

.lu_7d_vcm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}

.nd1q-qb3p {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414ZM4 17h1v-2a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2H4v2a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm7-3a1 1 0 0 1 0 2v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 0-2Zm4.5 2.001c.239-.412.402-.868.551-1.317A1.001 1.001 0 0 1 18 15v6a1 1 0 0 1-2 0v-2.832a1.57 1.57 0 0 1-1 0V21a1 1 0 0 1-2 0v-6a1 1 0 0 1 1.949-.316c.149.449.312.905.551 1.317M21 20a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="lu_7d_vcm"/><path class="nd1q-qb3p"/></g>`,
		"fallback": "coolicons:file-html-bulk-sharp",
	});
}

export default Component;
