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

.mgtmpu8pw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 4v6c.002 2.275 1.751 4.086 4 4.269V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4.095A5 5 0 0 0 9 4m12 3a1 1 0 0 1-1 1h-4l-2 2c-.369.369-1 .369-1 0V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1Z");
}

.ztqxpaccg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4.726M17 8h-1l-2 2c-.369.369-1 .369-1 0V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1z");
}
</style><g class="ft5dv1b6b"><path class="mgtmpu8pw"/><path class="ztqxpaccg"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-duotone",
	});
}

export default Component;
