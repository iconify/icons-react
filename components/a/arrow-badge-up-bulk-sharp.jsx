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

.l37bki_rf {
  d: path("M20 20a1.002 1.002 0 0 1-1.707.707L12 14.414l-6.293 6.293A1 1 0 0 1 4 20v-9c0-.265.105-.52.293-.707l7-7a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 20 11Zm-2-8.586l-6-6l-6 6v6.172l5.293-5.293a1 1 0 0 1 1.414 0L18 17.586Z");
}

.q5h-tjqjw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 11v9a1.002 1.002 0 0 1-1.707.707L12 14.414l-6.293 6.293A1 1 0 0 1 4 20v-9c0-.265.105-.52.293-.707l7-7a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 20 11");
}
</style><g class="cuyn6tgcc"><path class="q5h-tjqjw"/><path class="l37bki_rf"/></g>`,
		"fallback": "coolicons:arrow-badge-up-bulk-sharp",
	});
}

export default Component;
