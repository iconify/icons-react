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

.dzdft0bdg {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm-6 8c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592C9.546 21.801 8.772 22 8 22H6a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534C8.623 19.037 8.292 19 8 19c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C6.454 14.199 7.228 14 8 14h2a1 1 0 0 1 0 2Zm5 5v-6a1 1 0 0 1 2 0v2h2v-2a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2h-2v2a1 1 0 0 1-2 0");
}

.lu_7d_vcm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="lu_7d_vcm"/><path class="dzdft0bdg"/></g>`,
		"fallback": "coolicons:file-sh-bulk-sharp",
	});
}

export default Component;
