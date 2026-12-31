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

.hjdfh0bjl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2.122a1 1 0 0 1-1.25.968a3 3 0 0 0-1.252-.053c-.417.07-.814.228-1.165.463a4 4 0 0 1-.488.287A1.96 1.96 0 0 1 15 13a2.99 2.99 0 0 0-3 3v1a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 6h4l-4-4Z");
}

.prb2_s-me {
  d: path("m13.707 2.293l6 6A1 1 0 0 1 19 10h-6a1 1 0 0 1-1-1V3a1 1 0 0 1 1.698-.716l.009.008ZM14 5.414V8h2.586ZM22 16v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-1a1 1 0 0 1 1-1c.883 0 1.72-.349 2.445-.832a1 1 0 0 1 1.11 0c.725.483 1.562.832 2.445.832a1 1 0 0 1 1 1");
}
</style><g class="cuyn6tgcc"><path class="hjdfh0bjl"/><path class="prb2_s-me"/></g>`,
		"fallback": "coolicons:file-shield-corner-bulk-sharp",
	});
}

export default Component;
