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

.pnimpdb5s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m7.748-2.332l1 1.5a1.5 1.5 0 0 1 0 1.664l-1 1.5C9.925 15.567 8 14.984 8 13.5v-3c0-1.484 1.925-2.067 2.748-.832M16 9v6");
}

.sqpn068se {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 21a9 9 0 0 1-9-9a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9m-.252-9.832l-1-1.5A1.501 1.501 0 0 0 8 10.5v3a1.501 1.501 0 0 0 2.748.832l1-1.5a1.5 1.5 0 0 0 0-1.664");
}
</style><g class="ft5dv1b6b"><path class="sqpn068se"/><path class="pnimpdb5s"/></g>`,
		"fallback": "coolicons:circle-skip-forward-duotone-round",
	});
}

export default Component;
