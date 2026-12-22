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

.h-pot5bku {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20.766 10.221l-.971.197a4.01 4.01 0 0 0-4.627.75l-4 4a4 4 0 0 0-.539.669l-2.82 3.181L8 20l-5 1l1-5a8.944 8.944 0 1 1 16.766-5.779M14 18l4-4l3 3l-4 4h-3Z");
}

.m0k0mqbiy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 20l-5 1l1-5a8.944 8.944 0 1 1 16.766-5.779M14 21v-3l4-4l3 3l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="h-pot5bku"/><path class="m0k0mqbiy"/></g>`,
		"fallback": "coolicons:chat-circle-edit-corner-duotone-sharp",
	});
}

export default Component;
