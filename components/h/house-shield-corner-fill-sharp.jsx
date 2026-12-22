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
		"content": `<style>.gvnda3bdg {
  fill: currentColor;
  d: path("M17.117 12H15a2.99 2.99 0 0 0-3 3v2a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7a1.002 1.002 0 0 1-.331 1.698l-2.883 1a1 1 0 0 1-.328.055M15 14h6a1 1 0 0 1 1 1v2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-2a1 1 0 0 1 1-1");
}
</style><path class="gvnda3bdg"/>`,
		"fallback": "coolicons:house-shield-corner-fill-sharp",
	});
}

export default Component;
