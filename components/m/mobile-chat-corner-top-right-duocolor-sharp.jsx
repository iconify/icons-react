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
		"content": `<style>.c1vgusbgu {
  stroke-opacity: 0.4;
  d: path("M17 8h-1l-3 3V3h8v5z");
}

.igutvybbi {
  d: path("M9 3H3v18h10v-6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="c1vgusbgu"/><path class="igutvybbi"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-duocolor-sharp",
	});
}

export default Component;
