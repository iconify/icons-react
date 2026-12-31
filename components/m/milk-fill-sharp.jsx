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
		"content": `<style>.l-7ei5vzs {
  fill: currentColor;
  d: path("M7 4.333L6.3 3.4a1 1 0 0 0-.3-.266V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2.667L20.5 9h-10ZM5.75 6L9 10.333V22H4a1 1 0 0 1-1-1V10a1 1 0 0 1 .2-.6ZM11 11h10v10a1 1 0 0 1-1 1h-9Zm6.747 3.273A8 8 0 0 0 16.6 13.2a1 1 0 0 0-1.2 0a8 8 0 0 0-1.147 1.073C13.584 15.026 13 15.96 13 17a2.998 2.998 0 1 0 6 0c0-1.04-.584-1.974-1.253-2.727");
}
</style><path class="l-7ei5vzs"/>`,
		"fallback": "coolicons:milk-fill-sharp",
	});
}

export default Component;
