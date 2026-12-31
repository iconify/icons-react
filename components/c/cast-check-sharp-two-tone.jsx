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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pmbe3fbog {
  d: path("M15.7071 6.7071L18 9L22.2929 4.7071");
}

.s_kmi14ak {
  fill: currentColor;
  d: path("M3 20C3 20.552 2.552 21 2 21C1.448 21 1 20.552 1 20C1 19.448 1.448 19 2 19C2.552 19 3 19.448 3 20Z");
  stroke: none;
}

.u5flsrb4z {
  stroke-opacity: 0.4;
  d: path("M2 9L2 4L13 4M22 13L22 20L13 20");
}

.vqfch-rma {
  d: path("M1 16L2 16C4.209 16 6 17.791 6 20L6 21M1 12L2 12C6.418 12 10 15.582 10 20L10 21");
}
</style><g class="gp_8x1bzb"><path class="u5flsrb4z"/><path class="vqfch-rma"/><path class="s_kmi14ak"/><path class="pmbe3fbog"/></g>`,
		"fallback": "keyline-icons:cast-check-sharp-two-tone",
	});
}

export default Component;
