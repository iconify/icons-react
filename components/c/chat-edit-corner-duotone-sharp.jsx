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

.na5bracif {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.168 11.168l-4 4A4 4 0 0 0 10.121 17H7l-4 4V3h18v7.535h-.988a4.01 4.01 0 0 0-4.844.633M14 18l4-4l3 3l-4 4h-3Z");
}

.ndo-_2b0j {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 17H7l-4 4V3h18v7.535M14 21v-3l4-4l3 3l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="na5bracif"/><path class="ndo-_2b0j"/></g>`,
		"fallback": "coolicons:chat-edit-corner-duotone-sharp",
	});
}

export default Component;
