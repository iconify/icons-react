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
		"content": `<style>.f_13iljtw {
  d: path("M21 12q0 0 0 0a9 9 0 0 0-9-9a9 9 0 0 0-.063 18M12 3c-2.21 0-4 4.03-4 9c0 4.923 1.756 8.923 3.937 8.999M12 3c2.21 0 4 4.03 4 9M3 12h18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vxa2dmz6j {
  stroke-opacity: 0.4;
  d: path("m16 16l4 4m0-4l-4 4");
}
</style><g class="nrj6p8qat"><path class="vxa2dmz6j"/><path class="f_13iljtw"/></g>`,
		"fallback": "coolicons:globe-close-corner-duocolor-sharp",
	});
}

export default Component;
