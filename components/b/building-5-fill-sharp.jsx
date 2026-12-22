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
		"content": `<style>.fttfejbrw {
  fill: currentColor;
  d: path("M4 3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v17h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h1Zm6 4H9a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2m5 0h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2m-6 4a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2Zm6 0h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2m-6 4a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2Zm6 0h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2");
}
</style><path class="fttfejbrw"/>`,
		"fallback": "coolicons:building-5-fill-sharp",
	});
}

export default Component;
