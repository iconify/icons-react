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
		"content": `<style>.nd3z5qrud {
  fill: currentColor;
  d: path("M3 19h1V6a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v2.733a3 3 0 0 1 2.874.486l3 2.4A3 3 0 0 1 20 13.961V19h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m8-13a.997.997 0 0 0-1-1H7a.997.997 0 0 0-1 1v13h2v-5.039c0-.911.414-1.773 1.126-2.342l1.874-1.5Z");
}
</style><path class="nd3z5qrud"/>`,
		"fallback": "coolicons:building-1-fill",
	});
}

export default Component;
