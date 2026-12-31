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

.keuwbeeww {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H3V11h12m-6 0V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m5 18v-3l4-4l3 3l-4 4Z");
}

.qnwy7ebkx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m1.138 7.193l-.055.06l-1.915 1.915A4 4 0 0 0 10 18v3H3V11h12ZM14 18l4-4l3 3l-4 4h-3Z");
}
</style><g class="ft5dv1b6b"><path class="qnwy7ebkx"/><path class="keuwbeeww"/></g>`,
		"fallback": "coolicons:agent-edit-corner-duotone-sharp",
	});
}

export default Component;
