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
		"content": `<style>.uk248-x2z {
  fill: currentColor;
  d: path("M13.2 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m7.79-1a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM15.2 5a1.001 1.001 0 1 0 2.002-.002A1.001 1.001 0 0 0 15.2 5m1.53 10.131a2.997 2.997 0 0 1-1.342 4.025L10.38 21.66a3 3 0 0 1-4.025-1.341l-4.025-8.05a2.997 2.997 0 0 1 1.342-4.025L8.68 5.74a3 3 0 0 1 4.025 1.341ZM16.3 11.2a2.85 2.85 0 1 1 5.7 0a2.85 2.85 0 0 1-5.7 0M8.233 9.317l-.715.358h-.001l-.715.358a2 2 0 0 0-.894 2.683l2.236 4.472a2 2 0 0 0 2.683.895l1.431-.716a2 2 0 0 0 .894-2.683l-2.236-4.472a2 2 0 0 0-2.683-.895M18.3 11.2a.851.851 0 1 0 1.702 0a.851.851 0 0 0-1.702 0m-7.652 4.736l-.715.358l-2.237-4.472l1.431-.716l2.237 4.472Z");
}
</style><path class="uk248-x2z"/>`,
		"fallback": "coolicons:soap-fill-sharp",
	});
}

export default Component;
