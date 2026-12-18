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
		"content": `<style>.rykj3tbch {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 20.9319 5.5495 21.715 9 21.937L9.9358 21.9972M19 9L19 8L19 4M3 12C3 12.9319 5.5495 13.715 9 13.937L9.9358 13.9972M17 12C18.1046 12 19 12.8954 19 14C19 15.1046 18.1046 16 17 16C15.8954 16 15 15.1046 15 14C15 12.8954 15.8954 12 17 12ZM13 23L13 22C13 20.8954 13.8954 20 15 20L19 20C20.1046 20 21 20.8954 21 22L21 23");
}
</style><path class="rykj3tbch"/>`,
		"fallback": "keyline-icons:database-user-sharp",
	});
}

export default Component;
