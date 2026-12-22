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
		"content": `<style>.ts75hobqm {
  fill: currentColor;
  d: path("m18.707 4.293l3 3a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L18.586 9H15v4a2 2 0 0 1-2 2H9v4a2 2 0 0 1-2 2H3a1 1 0 0 1 0-2h4v-4a2 2 0 0 1 2-2h4V9a2 2 0 0 1 2-2h3.586l-1.293-1.293a1 1 0 0 1 1.414-1.414");
}
</style><path class="ts75hobqm"/>`,
		"fallback": "coolicons:rollout-fill",
	});
}

export default Component;
