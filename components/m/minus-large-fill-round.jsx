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
		"content": `<style>.wkvyaqzwe {
  fill: currentColor;
  d: path("M3 11h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><path class="wkvyaqzwe"/>`,
		"fallback": "coolicons:minus-large-fill-round",
	});
}

export default Component;
