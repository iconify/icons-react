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
		"content": `<style>.ai-nchabd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M21.7071 21.7071C21.5261 21.8881 21.2761 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 8L8 8ZM7.6569 4L7.6569 2.0001L8.6569 2.0001L21 2.0001C21.5523 2.0001 22 2.4478 22 3.0001L22 15.3432L22 16.3432L22 18.3431L20.0001 16.3432L10.6569 7L14.8229 7L16.0229 4.0001L8.6569 4.0001ZM16.9771 7L20 7L20 4.0001L18.1771 4.0001Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vgdrjh0qa {
  d: path("M21 21L3 21L3 3M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="ai-nchabd"/><path class="vgdrjh0qa"/></g>`,
		"fallback": "keyline-icons:clapperboard-off-sharp-two-tone",
	});
}

export default Component;
