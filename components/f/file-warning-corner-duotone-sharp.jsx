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
		"content": `<style>.bo19jbcjd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h9M13 3l6 6m-6-6v6h6m-1 6v3m0 3h.01");
}

.ft5dv1b6b {
  fill: none;
}

.nkqt3u6na {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6h-1.201l-.088.307l-.19.654a1.4 1.4 0 0 1-.435.675l-.867.74c-.123.104-.267.178-.401.265A4 4 0 0 0 14 15v6H5V3Zm0 5h4l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="nkqt3u6na"/><path class="bo19jbcjd"/></g>`,
		"fallback": "coolicons:file-warning-corner-duotone-sharp",
	});
}

export default Component;
