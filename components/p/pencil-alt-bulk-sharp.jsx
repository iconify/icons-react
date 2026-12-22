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
		"content": `<style>.ch-_gcckx {
  d: path("m3.293 15.293l12-12a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-12 12A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4c0-.265.105-.52.293-.707M5 19h2.586l11-11L16 5.414l-11 11Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.tpm1nlt8l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 20v-4c0-.265.105-.52.293-.707l12-12a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-12 12A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="tpm1nlt8l"/><path class="ch-_gcckx"/></g>`,
		"fallback": "coolicons:pencil-alt-bulk-sharp",
	});
}

export default Component;
