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

.feymepbxp {
  d: path("m13.707 2.293l6 6A1 1 0 0 1 19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707M14 5.414V7a.997.997 0 0 0 1 1h1.586ZM11 12h2a2 2 0 0 1 2 2h5a1 1 0 0 1 0 2h-1.362a5.7 5.7 0 0 1 1.119 2.149a2 2 0 1 1-2.004.287c-.443-1.275-1.448-2.081-2.755-2.342A2 2 0 0 1 13 18h-2a2 2 0 0 1-1.998-1.906c-1.307.261-2.312 1.067-2.755 2.342a2 2 0 1 1-2.004-.287A5.7 5.7 0 0 1 5.362 16H4a1 1 0 0 1 0-2h5a2 2 0 0 1 2-2m2 3v-1h-2v2h2Z");
}

.fwh09ab1u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="fwh09ab1u"/><path class="feymepbxp"/></g>`,
		"fallback": "coolicons:file-vector-bulk-round",
	});
}

export default Component;
