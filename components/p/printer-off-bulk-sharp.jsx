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

.g27h7xbec {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m6 6l12 12H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm15.818 11.575L10.243 6H21a1 1 0 0 1 1 1v10c0 .206-.064.407-.182.575");
}

.zq21rhb1p {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L19 20.414V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M9 2h9a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V4H9a1 1 0 0 1 0-2M7 16v4h10v-1.586L14.586 16Z");
}
</style><g class="cuyn6tgcc"><path class="g27h7xbec"/><path class="zq21rhb1p"/></g>`,
		"fallback": "coolicons:printer-off-bulk-sharp",
	});
}

export default Component;
