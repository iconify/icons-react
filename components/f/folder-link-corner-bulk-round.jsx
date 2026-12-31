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
		"content": `<style>.au2bzwbkf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.707 3.293L12.414 5H17a5 5 0 0 1 5 5v1.669a1 1 0 0 1-1.429.903A5.9 5.9 0 0 0 18 12a3 3 0 0 0-1.125.214a1 1 0 0 1-.75 0A3 3 0 0 0 15 12a5.9 5.9 0 0 0-2.288.447c-.716.29-1.367.72-1.913 1.266c-1.589 1.528-2.185 3.894-1.556 6.001A1 1 0 0 1 8.285 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293");
}

.cuyn6tgcc {
  fill: currentColor;
}

.p18w5obci {
  d: path("M13.443 21.685a4 4 0 0 1-2.363-4.48A4 4 0 0 1 15 14a1 1 0 0 1 0 2a2 2 0 1 0 0 4a1 1 0 0 1 0 2a4 4 0 0 1-1.557-.315m6.114-7.37a4 4 0 0 1 2.363 4.48A4 4 0 0 1 18 22a1 1 0 0 1 0-2a2 2 0 1 0 0-4a1 1 0 0 1 0-2a4 4 0 0 1 1.557.315M18 17a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="au2bzwbkf"/><path class="p18w5obci"/></g>`,
		"fallback": "coolicons:folder-link-corner-bulk-round",
	});
}

export default Component;
