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
		"content": `<style>.t6--qib7h {
  fill: currentColor;
  d: path("M20 9v2a1 1 0 0 1-1 1h-3a3.984 3.984 0 0 0-4 4v1a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9m-7-3a2 2 0 0 0 2 2h2l-4-4Zm7 8a2 2 0 0 1 2 2v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-1a2 2 0 0 1 2-2Z");
}
</style><path class="t6--qib7h"/>`,
		"fallback": "coolicons:file-shield-corner-fill-round",
	});
}

export default Component;
