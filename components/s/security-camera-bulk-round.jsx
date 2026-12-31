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
		"content": `<style>.a_y186mvb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.048 10.363a4 4 0 0 1 2.828-4.899l9.66-2.588a4 4 0 0 1 4.899 2.829l.517 1.932a4 4 0 0 1-2.828 4.899l-9.66 2.588a4 4 0 0 1-4.899-2.829Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.glni5ac-e {
  d: path("m16.571 6.74l.518 1.932a1 1 0 0 1-1.932.518l-.518-1.932a1 1 0 0 1 1.932-.518M13 13.141V15a.997.997 0 0 0 1 1h4a1 1 0 0 1 2 0v5a1 1 0 0 1-2 0v-3h-4a3 3 0 0 1-3-3v-1.859a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="a_y186mvb"/><path class="glni5ac-e"/></g>`,
		"fallback": "coolicons:security-camera-bulk-round",
	});
}

export default Component;
