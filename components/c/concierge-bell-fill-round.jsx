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
		"content": `<style>.l4t5rn1zq {
  fill: currentColor;
  d: path("M2.168 6.445a11.7 11.7 0 0 1 3.277-3.277a1 1 0 0 1 1.11 1.664a9.7 9.7 0 0 0-2.723 2.723a1 1 0 0 1-1.664-1.11M10 3h4a1 1 0 0 1 0 2h-1v2.054A9.014 9.014 0 0 1 20.946 15H3.054A9.014 9.014 0 0 1 11 7.054V5h-1a1 1 0 0 1 0-2m8.555.168a11.7 11.7 0 0 1 3.277 3.277a1 1 0 0 1-1.664 1.11a9.7 9.7 0 0 0-2.723-2.723a1 1 0 0 1 1.11-1.664M21.829 17A3 3 0 0 1 19 21H5a3 3 0 0 1-2.829-4Z");
}
</style><path class="l4t5rn1zq"/>`,
		"fallback": "coolicons:concierge-bell-fill-round",
	});
}

export default Component;
