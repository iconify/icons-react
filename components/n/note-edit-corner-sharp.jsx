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
		"content": `<style>.kph955bzk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 20H4V4h16v6.127M14 21v-3l4-4l3 3l-4 4Z");
}
</style><path class="kph955bzk"/>`,
		"fallback": "coolicons:note-edit-corner-sharp",
	});
}

export default Component;
