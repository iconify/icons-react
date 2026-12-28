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
		"content": `<style>.v4wgf2bix {
  fill: currentColor;
  d: path("M11 23L1.5357 18.038C1.2063 17.8653 1 17.5242 1 17.1523L1 7.4574L11 12.6097ZM2.0137 5.7298L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L22.4362 5.9479C22.781 6.115 23 6.4645 23 6.8477L23 17.1523C23 17.5242 22.7937 17.8653 22.4643 18.038L13 23L13 11.3903Z");
}
</style><path class="v4wgf2bix"/>`,
		"fallback": "keyline-icons:box-face-left-sharp-fill",
	});
}

export default Component;
