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
		"content": `<style>.doqm1y04t {
  fill: currentColor;
  d: path("M4 17V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2.065a1 1 0 0 1-1.14.99a5 5 0 0 0-1.055-.05a3 3 0 0 0-.93.209c-.241.097-.51.097-.75 0A3 3 0 0 0 15 12a5.99 5.99 0 0 0-6.004 6.096a6 6 0 0 0 .571 2.464a1 1 0 0 1-.989 1.422A5 5 0 0 1 4 17m9-13v2a2 2 0 0 0 2 2h2Zm2 18a4 4 0 0 1 0-8a1 1 0 0 1 0 2a2 2 0 1 0 0 4a1 1 0 0 1 0 2m3-8a4 4 0 0 1 0 8a1 1 0 0 1 0-2a2 2 0 1 0 0-4a1 1 0 0 1 0-2m-3 3h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2");
}
</style><path class="doqm1y04t"/>`,
		"fallback": "coolicons:file-link-corner-fill-round",
	});
}

export default Component;
