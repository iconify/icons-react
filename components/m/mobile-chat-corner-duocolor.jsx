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

.yk4ifmb5i {
  stroke-opacity: 0.4;
  d: path("M18 19h-1l-2 2v-5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1z");
}

.zb4woubgi {
  d: path("M11 21q0 0 0 0H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6.418");
}
</style><g class="nrj6p8qat"><path class="yk4ifmb5i"/><path class="zb4woubgi"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-duocolor",
	});
}

export default Component;
