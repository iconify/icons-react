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

.cvm1qfbnb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m5 3l10 10v3.764a3 3 0 0 1-1.658 2.683L12.236 20A2.234 2.234 0 0 1 9 18v-5.172a1 1 0 0 0-.293-.707L3.879 7.293A3 3 0 0 1 3 5.172V5a2 2 0 0 1 2-2m11.121 6.879L9.243 3H19a2 2 0 0 1 2 2v.172a3 3 0 0 1-.879 2.121l-3.293 3.293Z");
}

.dwxb8orqw {
  d: path("m4.707 1.293l14 14a.999.999 0 1 1-1.414 1.414l-14-14a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="cvm1qfbnb"/><path class="dwxb8orqw"/></g>`,
		"fallback": "coolicons:filter-off-bulk-round",
	});
}

export default Component;
