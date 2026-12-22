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

.mqk-zcb_k {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21c2-3 5-7 8-7a2 2 0 0 1 2 2v1c0 .738.631 1.369 1 1l6-6a1.414 1.414 0 0 0 0-2l-6-6c-.369-.369-1 .262-1 1v1a2 2 0 0 1-2 2c-5 0-7 5-8 13");
}

.obbugdw3o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 21c1-8 3-13 8-13a2 2 0 0 0 2-2V5c0-.738.631-1.369 1-1l6 6a1.415 1.415 0 0 1 0 2l-6 6c-.369.369-1-.262-1-1v-1a2 2 0 0 0-2-2c-3 0-6 4-8 7");
}
</style><g class="ft5dv1b6b"><path class="obbugdw3o"/><path class="mqk-zcb_k"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-right-duotone-round",
	});
}

export default Component;
