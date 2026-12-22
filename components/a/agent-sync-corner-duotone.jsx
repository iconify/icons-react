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

.kl1_ds3do {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8q.289 0 .554.078M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m12 17a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}

.y7xb0_b2b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m-9 7a2 2 0 0 1 2-2h8q.282 0 .554.078l-.274.951a7.5 7.5 0 0 0-1.549 1.655l-.012.018l-.033.049A4 4 0 0 0 11 16v5H5a2 2 0 0 1-2-2Z");
}
</style><g class="ft5dv1b6b"><path class="y7xb0_b2b"/><path class="kl1_ds3do"/></g>`,
		"fallback": "coolicons:agent-sync-corner-duotone",
	});
}

export default Component;
