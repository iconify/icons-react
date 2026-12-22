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

.n46ogfbed {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m8 10l2 2l-4 4l-4-4l4-4Z");
}

.zfqtx-p3s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 10l2 2l-4 4l-4-4l4-4zm4-2l4 4l-4 4m6-8l4 4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="n46ogfbed"/><path class="zfqtx-p3s"/></g>`,
		"fallback": "coolicons:keyframes-alt-duotone-sharp",
	});
}

export default Component;
