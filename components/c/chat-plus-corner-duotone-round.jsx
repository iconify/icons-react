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

.m4zoewqnb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H9c-1.281 0-2.36.36-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4.535M15 18h6m-3-3v6");
}

.z78vd_bql {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 3h10a4 4 0 0 1 4 4v4.535h-.988a4.01 4.01 0 0 0-5.778 2.1a1 1 0 0 1-.599.599A4.01 4.01 0 0 0 11.122 17H9c-1.055 0-2.225.228-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4");
}
</style><g class="ft5dv1b6b"><path class="z78vd_bql"/><path class="m4zoewqnb"/></g>`,
		"fallback": "coolicons:chat-plus-corner-duotone-round",
	});
}

export default Component;
