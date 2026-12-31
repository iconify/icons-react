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
		"content": `<style>.ooyxblbyk {
  fill: currentColor;
  d: path("M11 8H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1.465l-1.703 2.555A1 1 0 0 1 11 10Zm-7.764 2.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m12 0a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M9 22H3a1 1 0 0 1-1-1c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 6 17c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 10 21a1 1 0 0 1-1 1m12 0h-6a1 1 0 0 1-1-1c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 18 17c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 22 21a1 1 0 0 1-1 1");
}
</style><path class="ooyxblbyk"/>`,
		"fallback": "coolicons:users-chat-fill-sharp",
	});
}

export default Component;
