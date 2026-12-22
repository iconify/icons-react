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
		"content": `<style>.eeel97blr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 11a4.984 4.984 0 0 0-5 5v1a8 8 0 0 0 .293 2.209a1 1 0 0 1-.2.92a1.2 1.2 0 0 0-.293.787V21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.216 1.925l-.941.27Zm4 4a1 1 0 0 1 1 1v1c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4v-1a1 1 0 0 1 1-1Z");
}

.ft5dv1b6b {
  fill: none;
}

.w0h62m9fi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.8 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4.04 4.04 0 0 1 1.216 1.925M18 15h2a1 1 0 0 1 1 1v1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-1a1 1 0 0 1 1-1z");
}
</style><g class="ft5dv1b6b"><path class="eeel97blr"/><path class="w0h62m9fi"/></g>`,
		"fallback": "coolicons:house-shield-corner-duotone-round",
	});
}

export default Component;
