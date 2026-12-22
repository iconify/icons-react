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

.sl-n8abtf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l5.427 4.749M15 18a2.83 2.83 0 0 1 4 0m-6-3a6.4 6.4 0 0 1 8 0m-4 6h.01");
}

.zs116dx3j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m9.68 17.24l1.152 1.728c.11.165.169.356.168.555V21H6a2 2 0 0 1-2-2v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l5.427 4.749l-.654.748a10.4 10.4 0 0 0-7.593 2.224a4 4 0 0 0-1.457 2.524a4 4 0 0 0 .637 2.839Z");
}
</style><g class="ft5dv1b6b"><path class="zs116dx3j"/><path class="sl-n8abtf"/></g>`,
		"fallback": "coolicons:house-wifi-corner-duotone",
	});
}

export default Component;
