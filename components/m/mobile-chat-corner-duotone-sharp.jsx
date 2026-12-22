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

.inr_4hx8q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 3v8.128h-1v.409h.987A4 4 0 0 0 11 15v6H3V3Zm4 16l-2 2v-6h6v4Z");
}

.tavpe_b9h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H3V3h10v8.128M18 19h-1l-2 2v-6h6v4z");
}
</style><g class="ft5dv1b6b"><path class="inr_4hx8q"/><path class="tavpe_b9h"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-duotone-sharp",
	});
}

export default Component;
