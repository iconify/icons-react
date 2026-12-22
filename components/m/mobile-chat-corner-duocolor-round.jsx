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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u-nh3lbos {
  d: path("M10.632 20.653A4 4 0 0 1 9 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v4.804");
}

.ue7fykb7w {
  stroke-opacity: 0.4;
  d: path("M18 19h-1l-2 2v-4a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4z");
}
</style><g class="nrj6p8qat"><path class="ue7fykb7w"/><path class="u-nh3lbos"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-duocolor-round",
	});
}

export default Component;
