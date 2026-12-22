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
		"content": `<style>.c-tqr637j {
  stroke-opacity: 0.4;
  d: path("M17 8h-1l-2 2c-.369.369-1 .369-1 0V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1z");
}

.ksoa15bew {
  d: path("M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4.726");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="c-tqr637j"/><path class="ksoa15bew"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-duocolor",
	});
}

export default Component;
