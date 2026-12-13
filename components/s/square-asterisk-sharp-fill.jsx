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
		"content": `<style>.c69rsshhl {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L21 2ZM11 6L11 10L8.19922 7.90039L7 9.5L10.333 12L7 14.5L8.19922 16.0996L11 13.999L11 18L13 18L13 13.999L15.7998 16.0996L17 14.5L13.666 12L17 9.5L15.7998 7.90039L13 10L13 6L11 6Z");
}
</style><path clip-rule="evenodd" class="c69rsshhl"/>`,
		"fallback": "keyline-icons:square-asterisk-sharp-fill",
	});
}

export default Component;
