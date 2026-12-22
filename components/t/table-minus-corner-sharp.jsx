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
		"content": `<style>.pb_0pkb-x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H4V4h16v9M4 9h16M4 15h7.126M12 4v5m3 8h6");
}
</style><path class="pb_0pkb-x"/>`,
		"fallback": "coolicons:table-minus-corner-sharp",
	});
}

export default Component;
