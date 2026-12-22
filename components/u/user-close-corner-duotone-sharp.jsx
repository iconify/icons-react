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
		"content": `<style>.abs1xupyy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-1.551 9.639l.055.032l.496-.854V20c-.002.336.038.674.12 1H3a6 6 0 0 1 8.738-5.34l-.457.889Z");
}

.d-8gjj5lf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.738-5.34M16 16l4 4m0-4l-4 4");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="abs1xupyy"/><path class="d-8gjj5lf"/></g>`,
		"fallback": "coolicons:user-close-corner-duotone-sharp",
	});
}

export default Component;
