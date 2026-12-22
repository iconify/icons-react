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
		"content": `<style>.utkb0cd9z {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM2 15a1 1 0 0 1 1.832-.555L5 16.197l1.168-1.752A1 1 0 0 1 8 15v6a1 1 0 0 1-2 0v-2.697l-.168.252a1 1 0 0 1-1.664 0L4 18.303V21a1 1 0 0 1-2 0Zm7 0a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0Zm9.618 3H20a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0v-1h-3a1 1 0 0 1-.894-1.447l2-4a1 1 0 1 1 1.788.894ZM11 16v2h1a1 1 0 0 0 0-2Z");
}
</style><path class="utkb0cd9z"/>`,
		"fallback": "coolicons:file-mp4-fill-round",
	});
}

export default Component;
