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
		"content": `<style>.bogz2rdha {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18.641 8.51l2.51.359A1.499 1.499 0 0 1 22 11.414l-3.929 3.929l.751 4.506a1.509 1.509 0 0 1-2.164 1.598L12 19.118l-4.658 2.329a1.508 1.508 0 0 1-2.164-1.598l.751-4.506L2 11.414a1.499 1.499 0 0 1 .849-2.545l5.491-.785l2.318-4.637a1.5 1.5 0 0 1 2.684 0l2.318 4.637Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.sdlsxrb1b {
  d: path("m11.5 13.586l2.293-2.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0l-2-2a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="bogz2rdha"/><path class="sdlsxrb1b"/></g>`,
		"fallback": "coolicons:star-check-bulk-round",
	});
}

export default Component;
