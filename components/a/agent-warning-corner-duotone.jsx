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
		"content": `<style>.a13l8zbyo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m2.809 6.146l-.904.427l.016.037l.015.036l.013.038l.012.038l.947-.273A4.03 4.03 0 0 0 14 15v5.721l-.5-.854l-.034.018l-.035.018l-.035.016l-.036.015l.36.932A2 2 0 0 1 13 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8a2 2 0 0 1 1.809 1.146");
}

.ft5dv1b6b {
  fill: none;
}

.t7fkg3b6p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.72 20.866A2 2 0 0 1 13 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8c.799 0 1.489.468 1.809 1.146M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m9 12v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="a13l8zbyo"/><path class="t7fkg3b6p"/></g>`,
		"fallback": "coolicons:agent-warning-corner-duotone",
	});
}

export default Component;
