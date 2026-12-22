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
		"content": `<style>.afw9odbow {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m17.707 13.707l-3.586 3.586a2.996 2.996 0 0 1-4.242 0l-6.172-6.172a2.638 2.638 0 0 1 .402-4.062l6.227-4.151a3 3 0 0 1 3.328 0l6.227 4.151a2.638 2.638 0 0 1 .402 4.062Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.e9r31lbag {
  d: path("M13 7v1h7.045a1 1 0 1 1 0 2H13v8c0 .189.033.38.117.55c.08.164.202.303.34.42c.427.36 1.002.551 1.536.685C16.29 19.979 17.669 20 19 20a1 1 0 0 1 0 2c-2.399 0-6.463-.087-7.679-2.57A3.25 3.25 0 0 1 11 18v-8H3.955a1 1 0 1 1 0-2H11V3.404a1 1 0 1 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="afw9odbow"/><path class="e9r31lbag"/></g>`,
		"fallback": "coolicons:kite-bulk-round",
	});
}

export default Component;
