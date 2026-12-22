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

.fq1noc-mb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1h-4a2.99 2.99 0 0 0-3 3v2a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 6h4l-4-4Z");
}

.m3qu_tbyc {
  d: path("m13.707 2.293l6 6A1 1 0 0 1 19 10h-6a1 1 0 0 1-1-1V3a1 1 0 0 1 1.698-.716l.009.008ZM14 5.414V8h2.586ZM21 14a1 1 0 0 1 1 1v2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-2a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="fq1noc-mb"/><path class="m3qu_tbyc"/></g>`,
		"fallback": "coolicons:file-shield-corner-bulk-sharp",
	});
}

export default Component;
