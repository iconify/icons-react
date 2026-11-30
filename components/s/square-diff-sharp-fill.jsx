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
		"content": `<style>.sscv6nb4n {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2ZM13 11L16 11L16 9L13 9L13 6L11 6L11 9L8 9L8 11L11 11L11 14L13 14ZM8 16L8 18L16 18L16 16Z");
}
</style><path clip-rule="evenodd" class="sscv6nb4n"/>`,
		"fallback": "keyline-icons:square-diff-sharp-fill",
	});
}

export default Component;
