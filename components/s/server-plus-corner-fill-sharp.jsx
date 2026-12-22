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
		"content": `<style>.je7ovh1me {
  fill: currentColor;
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m4 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m4.53 13H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.344a1 1 0 0 1 1 1v.923c.024.312-.1.618-.335.826a3.006 3.006 0 0 0-.613 3.752A.997.997 0 0 1 11.53 21M19 21a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2ZM8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0");
}
</style><path class="je7ovh1me"/>`,
		"fallback": "coolicons:server-plus-corner-fill-sharp",
	});
}

export default Component;
