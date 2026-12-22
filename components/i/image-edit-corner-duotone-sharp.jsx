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

.qqgby5w5g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H3V3h18v7.535M3 16l5-5l3.672 3.672M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m2 13v-3l4-4l3 3l-4 4Z");
}

.x0dejpb8z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 3v7.535h-.988a4.01 4.01 0 0 0-4.844.633l-4 4A4 4 0 0 0 10 18v3H3V3Zm-7 15l4-4l3 3l-4 4h-3Z");
}
</style><g class="ft5dv1b6b"><path class="x0dejpb8z"/><path class="qqgby5w5g"/></g>`,
		"fallback": "coolicons:image-edit-corner-duotone-sharp",
	});
}

export default Component;
