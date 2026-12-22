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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sxc889bgr {
  d: path("M12 6V12H17M16 16L22 22M22 16L16 22");
}

.u8agf4ugk {
  stroke-opacity: 0.4;
  d: path("M2.2352 9.8437C2.0789 10.5518 2 11.2748 2 12C2 17.5228 6.4772 22 12 22M22 12C22 6.4772 17.5228 2 12 2C9.241 2 6.6046 3.1399 4.7147 5.1499M3.5572 2.315L4.0008 5.42C4.0398 5.6934 4.2931 5.8833 4.5665 5.8443L7.6715 5.4007");
}
</style><g class="nrj6p8qat"><path class="u8agf4ugk"/><path class="sxc889bgr"/></g>`,
		"fallback": "keyline-icons:history-x-two-tone",
	});
}

export default Component;
