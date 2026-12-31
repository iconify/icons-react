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

.oire_d1nh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.233 13.323A6 6 0 0 0 9 18v1a6 6 0 0 0 .198 1.555a9 9 0 1 1 11.66-10.158a6.008 6.008 0 0 0-9.625 2.926");
}

.x4bihzbxd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.592 9.313A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 5.642 8.353M12 3c-2.21 0-4 4.03-4 9c0 1.459.154 2.837.428 4.056M12 3c1.762 0 3.256 2.561 3.79 6.117M3 12h8.343M13 18a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Zm2-2v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="oire_d1nh"/><path class="x4bihzbxd"/></g>`,
		"fallback": "coolicons:globe-lock-corner-duotone-round",
	});
}

export default Component;
