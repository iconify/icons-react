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
		"content": `<style>.v3lu4v3iq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H7l-4 4V3h18v7.343M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><path class="v3lu4v3iq"/>`,
		"fallback": "coolicons:chat-lock-corner-sharp",
	});
}

export default Component;
