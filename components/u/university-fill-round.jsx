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
		"content": `<style>.vp8j-db6u {
  fill: currentColor;
  d: path("M13.053 9.673a3 3 0 0 1-2.106 0L3.649 6.936a1 1 0 0 1 0-1.872l7.298-2.737a3 3 0 0 1 2.106 0l7.298 2.737A1 1 0 0 1 21 6v3a1 1 0 0 1-2 0V7.443ZM7 12v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m4 0v5a1 1 0 0 1-2 0v-5a1 1 0 0 1 2 0m2 8a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><path class="vp8j-db6u"/>`,
		"fallback": "coolicons:university-fill-round",
	});
}

export default Component;
