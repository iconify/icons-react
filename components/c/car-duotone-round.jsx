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

.h8gagabdl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 18H6a2 2 0 0 1-2-2v-5.056c0-.621.145-1.233.422-1.789l1.472-2.944A4 4 0 0 1 9.472 4h5.056c1.515 0 2.9.856 3.578 2.211l1.472 2.944c.277.556.422 1.168.422 1.789V16a2 2 0 0 1-2 2");
}

.ra1qw_vgp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 18H6a2 2 0 0 1-2-2v-5.056a4 4 0 0 1 .422-1.789l1.472-2.944A4 4 0 0 1 9.472 4h5.056a4 4 0 0 1 3.578 2.211l1.472 2.944a4 4 0 0 1 .422 1.79V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 10h18M8 14h.01M16 14h.01");
}
</style><g class="ft5dv1b6b"><path class="h8gagabdl"/><path class="ra1qw_vgp"/></g>`,
		"fallback": "coolicons:car-duotone-round",
	});
}

export default Component;
