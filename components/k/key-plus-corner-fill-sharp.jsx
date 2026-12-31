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
		"content": `<style>.cnx91js7r {
  fill: currentColor;
  d: path("m9.172 9.164l6.871-6.871a.999.999 0 1 1 1.414 1.414l-.543.543l1.793 1.793a1 1 0 0 1-1.363 1.462a.999.999 0 0 1-1.462 1.363l-1.793-1.793l-3.503 3.503a4.536 4.536 0 1 1-1.414-1.414M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="cnx91js7r"/>`,
		"fallback": "coolicons:key-plus-corner-fill-sharp",
	});
}

export default Component;
