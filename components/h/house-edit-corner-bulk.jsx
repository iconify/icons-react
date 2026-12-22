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
		"content": `<style>.c0zy8474i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.875 11.875l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25c.492.431.83 1.014.963 1.656a1 1 0 0 1-1.469 1.073a3.005 3.005 0 0 0-3.595.497");
}

.cuyn6tgcc {
  fill: currentColor;
}

.vddrqkb7g {
  d: path("M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="c0zy8474i"/><path class="vddrqkb7g"/></g>`,
		"fallback": "coolicons:house-edit-corner-bulk",
	});
}

export default Component;
