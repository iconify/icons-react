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
		"content": `<style>.yuqw490bx {
  fill: currentColor;
  d: path("M23 7.4574L23 17.1523C23 17.5242 22.7937 17.8653 22.4643 18.038L13 23L13 12.6097ZM11 23L1.5357 18.038C1.2063 17.8653 1 17.5242 1 17.1523L1 6.8477C1 6.4645 1.219 6.115 1.5638 5.9479L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L21.9863 5.7298L11 11.3903Z");
}
</style><path class="yuqw490bx"/>`,
		"fallback": "keyline-icons:box-face-right-sharp-fill",
	});
}

export default Component;
