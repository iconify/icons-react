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
		"content": `<style>.t0wzq9bvx {
  fill: currentColor;
  d: path("m4.482 5.068l-.776-.776A3 3 0 0 1 5 4h14a3 3 0 0 1 1.294.292l-5.001 5.001c-.322.321-.817.707-1.293.707h-4c-.476 0-.971-.386-1.293-.707Zm-2.19.638l5.001 5.001c.712.72 1.668 1.292 2.707 1.293h4c1.039-.001 1.995-.573 2.707-1.293l5.001-5.001A3 3 0 0 1 22 7v4.859a1 1 0 0 1-1.439.898a5.8 5.8 0 0 0-3.078-.568a5.8 5.8 0 0 0-2.928 1.103a5.7 5.7 0 0 0-1.938 2.457a5.73 5.73 0 0 0-.389 3.104a.998.998 0 0 1-.989 1.147H5a3 3 0 0 1-3-3V7a3 3 0 0 1 .292-1.294m19.029 14.201l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="t0wzq9bvx"/>`,
		"fallback": "coolicons:mail-search-corner-fill",
	});
}

export default Component;
