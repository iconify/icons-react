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
		"content": `<style>.bqd9o-7iz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v12h6m10-9.873V8M4 8l2-4h12l2 4M4 8h16m-6 13v-3l4-4l3 3l-4 4Z");
}

.d0k5axb1o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18 4l2 4H4l2-4Zm-4 14l4-4l3 3l-4 4h-3Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="d0k5axb1o"/><path class="bqd9o-7iz"/></g>`,
		"fallback": "coolicons:package-edit-corner-duotone-sharp",
	});
}

export default Component;
