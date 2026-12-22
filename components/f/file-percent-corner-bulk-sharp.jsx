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

.htwk-tbag {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1h-4a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 6h4l-4-4Z");
}

.z6q6m4bwn {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm1.707 13.707a.999.999 0 1 1-1.414-1.414l6-6a.999.999 0 1 1 1.414 1.414ZM15.01 14a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2Zm5.98 8a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="htwk-tbag"/><path class="z6q6m4bwn"/></g>`,
		"fallback": "coolicons:file-percent-corner-bulk-sharp",
	});
}

export default Component;
