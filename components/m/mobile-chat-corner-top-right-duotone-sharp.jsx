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

.idiw_qb-j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 21H3V3h6v8a4 4 0 0 0 4 4Zm8-18v5h-5l-3 3V3Z");
}

.rpcyi5b-m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3H3v18h10v-6m4-7h-1l-3 3V3h8v5z");
}
</style><g class="ft5dv1b6b"><path class="idiw_qb-j"/><path class="rpcyi5b-m"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-duotone-sharp",
	});
}

export default Component;
