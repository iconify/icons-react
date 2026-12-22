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
		"content": `<style>.d05y-woez {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.632 20.653A4 4 0 0 1 9 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v4.804M18 19h-1l-2 2v-4a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4z");
}

.ft5dv1b6b {
  fill: none;
}

.oe9255ckf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 12h-1v.529h1A5.97 5.97 0 0 0 11 17v3.454l-.5-.855l-.054.03l-.055.03l-.055.028l-.056.027l-.056.026l.408.913c-.513.23-1.07.348-1.632.347H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4Zm4 7l-2 2v-4a2.003 2.003 0 0 1 2-2h2a2 2 0 1 1 0 4Z");
}
</style><g class="ft5dv1b6b"><path class="oe9255ckf"/><path class="d05y-woez"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-duotone-round",
	});
}

export default Component;
