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
		"content": `<style>.dgoi2-bat {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 3h10a4 4 0 0 1 4 4v6h-6a3.99 3.99 0 0 0-4 3.979V17H9c-1.055 0-2.225.228-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4");
}

.f7v04ac6w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H9c-1.281 0-2.36.36-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6m-6 4h6");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="dgoi2-bat"/><path class="f7v04ac6w"/></g>`,
		"fallback": "coolicons:chat-minus-corner-duotone-round",
	});
}

export default Component;
