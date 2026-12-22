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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.i8b_j97cp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2.121A4 4 0 0 0 18 11h-.018c-1.056 0-2.068.42-2.814 1.168l-3 3a4.01 4.01 0 0 0-.633 4.844V21H5V3Zm0 5h4l-4-4Z");
}

.qrp99lb3s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.535M19 11V9m-6-6l6 6m-6-6v6h6m-4 9l3 3l3-3m-3 3v-6");
}
</style><g class="ft5dv1b6b"><path class="i8b_j97cp"/><path class="qrp99lb3s"/></g>`,
		"fallback": "coolicons:file-download-corner-duotone-sharp",
	});
}

export default Component;
