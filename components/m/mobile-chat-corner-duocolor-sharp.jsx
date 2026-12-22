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
		"content": `<style>.cevw4rbhq {
  d: path("M11 21H3V3h10v8.128");
}

.miug48bpo {
  stroke-opacity: 0.4;
  d: path("M18 19h-1l-2 2v-6h6v4z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="miug48bpo"/><path class="cevw4rbhq"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-duocolor-sharp",
	});
}

export default Component;
