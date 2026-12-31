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
		"content": `<style>.woevm0b3p {
  fill: currentColor;
  d: path("M2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1m11-9v4.9a5.001 5.001 0 1 0-2 0V12a1 1 0 0 1 2 0");
}
</style><path class="woevm0b3p"/>`,
		"fallback": "coolicons:gradient-angular-fill-sharp",
	});
}

export default Component;
