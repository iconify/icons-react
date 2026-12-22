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

.g95zh1b3r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m-1 15H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4c1.454 0 2.791.784 3.496 2.055q-.153.28-.262.58a1 1 0 0 1-.599.599a3.93 3.93 0 0 0-1.735 1.231a4 4 0 0 0-.386 4.509l.165.969A4 4 0 0 1 11 21");
}

.sx8l106vg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.679 20.943A4 4 0 0 1 11 21H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4c1.38 0 2.596.698 3.315 1.761M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m6 15h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="g95zh1b3r"/><path class="sx8l106vg"/></g>`,
		"fallback": "coolicons:agent-plus-corner-duotone-round",
	});
}

export default Component;
