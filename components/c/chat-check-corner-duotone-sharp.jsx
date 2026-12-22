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
		"content": `<style>.f885jacdu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.168 13.168l-.812.812a1 1 0 0 1-1.036.237A4.005 4.005 0 0 0 11.121 17H7l-4 4V3h18v9c-.191 0-.383 0-.571.036l-.019.003a4 4 0 0 0-2.242 1.129");
}

.ft5dv1b6b {
  fill: none;
}

.yxkoqzbwd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H7l-4 4V3h18v9m-6 6l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="f885jacdu"/><path class="yxkoqzbwd"/></g>`,
		"fallback": "coolicons:chat-check-corner-duotone-sharp",
	});
}

export default Component;
