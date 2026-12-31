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
		"content": `<style>.e2ugtnb7l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m5 6l1-2h12l2 4v12H4V8zM4 8h16M9 17v-2l4-4l2 2l-4 4Z");
}

.ft5dv1b6b {
  fill: none;
}

.pvrkq2byu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m4 8l2-4h12l2 4Z");
}
</style><g class="ft5dv1b6b"><path class="pvrkq2byu"/><path class="e2ugtnb7l"/></g>`,
		"fallback": "coolicons:package-edit-duotone-sharp",
	});
}

export default Component;
