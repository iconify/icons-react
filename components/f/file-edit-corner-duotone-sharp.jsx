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

.jlkfj34hj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-2l-.054.118l-.337.736l-.002.004c-.13.28-.341.515-.607.672a3.5 3.5 0 0 0-.831.636l-.026.027l-3.975 3.975A4 4 0 0 0 10 18v3H5V3h8Zm-2-1l-4-4v4Zm-3 10l4-4l3 3l-4 4h-3Z");
}

.v6rw_vbon {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h5m3-18l6 6m-6-6v6h6m-5 12v-3l4-4l3 3l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="jlkfj34hj"/><path class="v6rw_vbon"/></g>`,
		"fallback": "coolicons:file-edit-corner-duotone-sharp",
	});
}

export default Component;
