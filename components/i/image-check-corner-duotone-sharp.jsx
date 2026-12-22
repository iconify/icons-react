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
		"content": `<style>.b8nf7zb6v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 12c-.191 0-.383 0-.571.036l-.019.003a4 4 0 0 0-2.242 1.129l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.784 5.794V21H3V3h18Z");
}

.ft5dv1b6b {
  fill: none;
}

.xm3_o6bxc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.536 21H3V3h18v9M3 16l5-5l4.172 4.172M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m3 10l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="b8nf7zb6v"/><path class="xm3_o6bxc"/></g>`,
		"fallback": "coolicons:image-check-corner-duotone-sharp",
	});
}

export default Component;
