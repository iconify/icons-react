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

.lj_04_b7i {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.091 20.849A4 4 0 0 1 11 21H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4c1.223 0 2.317.549 3.051 1.413M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m7 13l4 4m0-4l-4 4");
}

.riog37b4s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m2.101 6.473A3.99 3.99 0 0 0 12 16.019V20q-.003.43.085.851c-.351.099-.72.149-1.085.149H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4a3.97 3.97 0 0 1 3.101 1.473");
}
</style><g class="ft5dv1b6b"><path class="riog37b4s"/><path class="lj_04_b7i"/></g>`,
		"fallback": "coolicons:agent-close-corner-duotone-round",
	});
}

export default Component;
