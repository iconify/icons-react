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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.uljtan6cv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.6 16.4a2.264 2.264 0 0 1-3.2 0l-.8-.8a2.264 2.264 0 0 1 0-3.2l4.8-4.8a2.264 2.264 0 0 1 3.2 0l.8.8a2.264 2.264 0 0 1 0 3.2Z");
}

.xorhnob_z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 14l-2.4 2.4a2.263 2.263 0 0 1-3.2 0l-.8-.8a2.263 2.263 0 0 1 0-3.2l4.8-4.8a2.263 2.263 0 0 1 3.2 0l.8.8a2.263 2.263 0 0 1 0 3.2zM3 11a9.01 9.01 0 0 1 4-7M3 4h4v4m14 5a9.01 9.01 0 0 1-4 7m4 0h-4v-4");
}
</style><g class="ft5dv1b6b"><path class="uljtan6cv"/><path class="xorhnob_z"/></g>`,
		"fallback": "coolicons:rotate-device-duotone-round",
	});
}

export default Component;
