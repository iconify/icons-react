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
		"content": `<style>.nen2lf76f {
  fill: currentColor;
  d: path("M21 10H3c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0L16 5.171V3a1 1 0 0 1 2 0v3.921l2.659 2.326c.217.19.341.465.341.753m0 2v9a1 1 0 0 1-1 1h-5v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v6H4a1 1 0 0 1-1-1v-9Z");
}
</style><path class="nen2lf76f"/>`,
		"fallback": "coolicons:cabin-fill-sharp",
	});
}

export default Component;
