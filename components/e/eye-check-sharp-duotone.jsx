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

.hhdqmgbgr {
  d: path("M15.7071 19.7071L18 22L22.2929 17.7071");
}

.jongp4bao {
  stroke-opacity: 0.4;
  d: path("M13 18L12 18C7.206 18 3.0523 14.6771 2 10C3.0523 5.3229 7.206 2 12 2C16.794 2 20.9477 5.3229 22 10C21.8427 10.6991 21.6161 11.368 21.3285 12L21.0619 12.5858");
}

.olfib4fzh {
  fill: currentColor;
  d: path("M16 10C16 12.2091 14.2091 14 12 14C9.7909 14 8 12.2091 8 10C8 7.7909 9.7909 6 12 6C14.2091 6 16 7.7909 16 10Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="jongp4bao"/><path class="olfib4fzh"/><path class="hhdqmgbgr"/></g>`,
		"fallback": "keyline-icons:eye-check-sharp-duotone",
	});
}

export default Component;
