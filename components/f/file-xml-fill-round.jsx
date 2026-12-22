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
		"content": `<style>.y4nvuebdh {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM5 16.197l1.168-1.752a1 1 0 0 1 1.664 1.11L6.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L5 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L3.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11Zm5.832-1.752L12 16.197l1.168-1.752A1 1 0 0 1 15 15v6a1 1 0 0 1-2 0v-2.697l-.168.252a1 1 0 0 1-1.664 0L11 18.303V21a1 1 0 0 1-2 0v-6a1 1 0 0 1 1.832-.555M18 20h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Z");
}
</style><path class="y4nvuebdh"/>`,
		"fallback": "coolicons:file-xml-fill-round",
	});
}

export default Component;
