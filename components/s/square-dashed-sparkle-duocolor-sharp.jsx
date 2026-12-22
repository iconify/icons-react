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
		"content": `<style>.bhpe_gbhb {
  d: path("M7 3H3v4m14-4h4v4M3 17v4h4m10 0h4v-4M11 3h2m-2 18h2M3 11v2m18-2v2");
}

.feo-1jb0f {
  stroke-opacity: 0.4;
  d: path("M12 7c0 3 2 5 5 5c-3 0-5 2-5 5c0-3-2-5-5-5c3 0 5-2 5-5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="feo-1jb0f"/><path class="bhpe_gbhb"/></g>`,
		"fallback": "coolicons:square-dashed-sparkle-duocolor-sharp",
	});
}

export default Component;
