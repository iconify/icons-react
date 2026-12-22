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
		"content": `<style>.kdk6_sb6j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 20H3V4h7l2 2h9v4.535M14 21v-3l4-4l3 3l-4 4Z");
}
</style><path class="kdk6_sb6j"/>`,
		"fallback": "coolicons:folder-edit-corner-sharp",
	});
}

export default Component;
