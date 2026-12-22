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

.kwmaer5hx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H3V4h7l2 2h9v5.535M15 18h6m-3-3v6");
}

.x5e7a6d_x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.535h-.988a4.013 4.013 0 0 0-5.778 2.1a1 1 0 0 1-.599.599a4 4 0 0 0-2.508 4.79V20H3V4h7Z");
}
</style><g class="ft5dv1b6b"><path class="x5e7a6d_x"/><path class="kwmaer5hx"/></g>`,
		"fallback": "coolicons:folder-plus-corner-duotone-sharp",
	});
}

export default Component;
