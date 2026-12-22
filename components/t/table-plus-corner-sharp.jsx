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
		"content": `<style>.dyp792bkk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H4V4h16v7.127M4 9h16M4 15h7.535M12 4v5m3 9h6m-3-3v6");
}
</style><path class="dyp792bkk"/>`,
		"fallback": "coolicons:table-plus-corner-sharp",
	});
}

export default Component;
