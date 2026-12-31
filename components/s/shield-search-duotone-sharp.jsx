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

.r3mbok_ij {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3q4 3 8 3v4c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V6q4 0 8-3m-3 8.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0m4.268 1.768L15 15");
}

.vb6-aobuc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 6v4c-.003 5.351-3.324 8.92-8 11c-4.676-2.08-7.997-5.649-8-11V6c2.961-.001 5.668-1.252 8-3c2.332 1.748 5.039 2.999 8 3m-8.5 8a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5");
}
</style><g class="ft5dv1b6b"><path class="vb6-aobuc"/><path class="r3mbok_ij"/></g>`,
		"fallback": "coolicons:shield-search-duotone-sharp",
	});
}

export default Component;
