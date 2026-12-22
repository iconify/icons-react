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

.incy49h9q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h14a2 2 0 0 1 2 2v6.535h-.988a4.01 4.01 0 0 0-5.778 2.1a1 1 0 0 1-.599.599A4.01 4.01 0 0 0 11.122 17H8c-.778 0-1.469.47-2 1l-2 2c-.369.369-1-.262-1-1V5a2 2 0 0 1 2-2");
}

.laas6gb_d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H8c-.64 0-1.36.36-2 1l-2 2c-.369.369-1-.262-1-1V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.535M15 18h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="incy49h9q"/><path class="laas6gb_d"/></g>`,
		"fallback": "coolicons:chat-plus-corner-duotone",
	});
}

export default Component;
