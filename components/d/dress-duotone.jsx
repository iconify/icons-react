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
		"content": `<style>.dgx5_7bbn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 3l-.865 4.327a2 2 0 0 0 .172 1.287L9 12l-4.029 7.252A1.177 1.177 0 0 0 6 21h12c.897 0 1.464-.964 1.029-1.748L15 12l1.693-3.386a2 2 0 0 0 .172-1.287L16 3m-7 9h6m1-9a4 4 0 1 1-8 0");
}

.ft5dv1b6b {
  fill: none;
}

.vrmmudbez {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 3a4 4 0 0 0 8 0l.865 4.327c.088.436.027.889-.172 1.287L15 12l4.029 7.252A1.176 1.176 0 0 1 18 21H6a1.177 1.177 0 0 1-1.029-1.748L9 12L7.307 8.614a2 2 0 0 1-.172-1.287Z");
}
</style><g class="ft5dv1b6b"><path class="vrmmudbez"/><path class="dgx5_7bbn"/></g>`,
		"fallback": "coolicons:dress-duotone",
	});
}

export default Component;
