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

.g2ye-wb1r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 20v-4c0-.265.105-.52.293-.707l10-10a3.828 3.828 0 0 1 5.414 5.414l-10 10A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1");
}

.x-pjbt76i {
  d: path("m3.293 15.293l10-10a3.828 3.828 0 0 1 5.414 5.414l-10 10A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4c0-.265.105-.52.293-.707M5 19h2.586l9.707-9.707a1.829 1.829 0 0 0-2.586-2.586L5 16.414Z");
}
</style><g class="cuyn6tgcc"><path class="g2ye-wb1r"/><path class="x-pjbt76i"/></g>`,
		"fallback": "coolicons:pencil-alt-bulk-round",
	});
}

export default Component;
