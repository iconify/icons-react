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
		"content": `<style>.z6k-1wbyg {
  fill: currentColor;
  d: path("M20 9v2a1 1 0 0 1-1 1h-4a2.99 2.99 0 0 0-3 3v2a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9m-7-1h4l-4-4Zm2 6h6a1 1 0 0 1 1 1v2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-2a1 1 0 0 1 1-1");
}
</style><path class="z6k-1wbyg"/>`,
		"fallback": "coolicons:file-shield-corner-fill-sharp",
	});
}

export default Component;
