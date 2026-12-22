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
		"content": `<style>.t8-y_ryfx {
  fill: currentColor;
  d: path("M8.293 8.707a.999.999 0 1 1 1.414-1.414L11 8.586V3a1 1 0 0 1 2 0v5.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0Zm9.758-1.391A.999.999 0 0 1 19.2 6.02c.35.072.636.325.749.664l1.999 5.999l.001.001A1 1 0 0 1 22 13v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-8a1 1 0 0 1 .051-.316l2-6a1.001 1.001 0 0 1 1.898.632L4.387 12H8c.265 0 .52.105.707.293L10.414 14h3.172l1.707-1.707A1 1 0 0 1 16 12h3.613Z");
}
</style><path class="t8-y_ryfx"/>`,
		"fallback": "coolicons:inbox-download-fill-sharp",
	});
}

export default Component;
