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

.mo4ma1bxm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M15.804 3.981a.536.536 0 0 1 .903-.274l3.586 3.586a.536.536 0 0 1-.274.903L16 9a5 5 0 0 1-7 7l-.804 4.019a.536.536 0 0 1-.903.274l-3.586-3.586a.536.536 0 0 1 .274-.903L8 15a5 5 0 0 1 7-7ZM15 8l1 1a5 5 0 0 0-1-1m-6 8l-1-1c.284.379.621.716 1 1");
}

.qq-xi9baz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 12a5 5 0 1 0 10 0a5 5 0 0 0-10 0m8-4l.804-4.02a.535.535 0 0 1 .903-.273l3.586 3.586a.535.535 0 0 1-.274.903L16 9m-7 7l-.804 4.02a.535.535 0 0 1-.903.273l-3.586-3.586a.535.535 0 0 1 .274-.903L8 15");
}
</style><g class="ft5dv1b6b"><path class="mo4ma1bxm"/><path class="qq-xi9baz"/></g>`,
		"fallback": "coolicons:candy-duotone-round",
	});
}

export default Component;
