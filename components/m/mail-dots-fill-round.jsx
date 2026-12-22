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
		"content": `<style>.d0sei935a {
  fill: currentColor;
  d: path("M3.677 5.263A4.98 4.98 0 0 1 7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.737 9.848 14.749 10 14 10h-4c-.749 0-1.737-.152-2.293-.707Zm-1.208 1.62l3.824 3.824C7.252 11.665 8.683 12 10 12h4c1.317 0 2.748-.335 3.707-1.293l3.824-3.824c.31.664.47 1.384.469 2.117v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117M8.01 15H8a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M12 15a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm4.01 0H16a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="d0sei935a"/>`,
		"fallback": "coolicons:mail-dots-fill-round",
	});
}

export default Component;
