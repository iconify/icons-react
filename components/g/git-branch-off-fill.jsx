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

.oyyo_xryk {
  d: path("M6 21L6 18M6 12.3431L6 9C6.0433 9.7788 6.2123 10.7597 6.5579 11.7853M8.6276 15.3724C10.0198 16.8832 12.0663 18 15 18M22 2L2 22");
}

.xnrt78gti {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14C20.2091 14 22 15.7909 22 18ZM10 6C10 8.2091 8.2091 10 6 10C3.7909 10 2 8.2091 2 6C2 3.7909 3.7909 2 6 2C8.2091 2 10 3.7909 10 6Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="xnrt78gti"/><path class="oyyo_xryk"/></g>`,
		"fallback": "keyline-icons:git-branch-off-fill",
	});
}

export default Component;
