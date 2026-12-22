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

.cyt_gbc0a {
  d: path("m13.707 2.293l6 6A1 1 0 0 1 19 10h-6a1 1 0 0 1-1-1V3a1 1 0 0 1 1.698-.716l.009.008ZM14 5.414V8h2.586ZM21 16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0m-2 0a1 1 0 0 0-2 0Z");
}

.om4fwbbtj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9a2 2 0 0 1-2 2a5 5 0 0 0-1.523.237a5 5 0 0 0-3.201 3.107a1 1 0 0 1-.278.415A3 3 0 0 0 12 17v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 6h4l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="om4fwbbtj"/><path class="cyt_gbc0a"/></g>`,
		"fallback": "coolicons:file-lock-corner-bulk-sharp",
	});
}

export default Component;
