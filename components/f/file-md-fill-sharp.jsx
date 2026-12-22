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
		"content": `<style>.pttqqhbok {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM5 15a1 1 0 0 1 1.832-.555L8 16.197l1.168-1.752A1 1 0 0 1 11 15v6a1 1 0 0 1-2 0v-2.697l-.168.252a1 1 0 0 1-1.664 0L7 18.303V21a1 1 0 0 1-2 0Zm10-1c2.555.001 3.999 1.445 4 4c-.001 2.555-1.445 3.999-4 4h-1a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm0 2v4c1.441 0 2-.559 2-2s-.559-2-2-2");
}
</style><path class="pttqqhbok"/>`,
		"fallback": "coolicons:file-md-fill-sharp",
	});
}

export default Component;
