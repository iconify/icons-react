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
		"content": `<style>.f7iy_kauc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 15h2l1.684 5.051a.414.414 0 0 1-.578.502l-2.659-1.329a1 1 0 0 0-.894 0l-2.659 1.329a.414.414 0 0 1-.578-.502L10 15za6 6 0 1 1 0-12a6 6 0 0 1 0 12");
}

.ft5dv1b6b {
  fill: none;
}

.t5_euoapg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 9a6 6 0 1 0 12 0A6 6 0 0 0 6 9m8 6l1.684 5.051a.414.414 0 0 1-.578.502l-2.659-1.33a1 1 0 0 0-.894 0l-2.659 1.33a.414.414 0 0 1-.578-.502L10 15");
}
</style><g class="ft5dv1b6b"><path class="f7iy_kauc"/><path class="t5_euoapg"/></g>`,
		"fallback": "coolicons:award-duotone",
	});
}

export default Component;
