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
		"content": `<style>.mfayh-bbp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 17H7l-4 4V3h18v7.535M14 21v-3l4-4l3 3l-4 4Z");
}
</style><path class="mfayh-bbp"/>`,
		"fallback": "coolicons:chat-edit-corner-sharp",
	});
}

export default Component;
