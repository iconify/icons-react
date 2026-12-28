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
		"content": `<style>.ia5nl5oqx {
  d: path("M16 20L18 22L22 18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oe-b2sr4m {
  stroke-opacity: 0.4;
  d: path("M12 18C7.206 18 3.0523 14.6771 2 10C3.0523 5.3229 7.206 2 12 2C16.794 2 20.9477 5.3229 22 10C21.8427 10.6991 21.6161 11.368 21.3285 12");
}

.olfib4fzh {
  fill: currentColor;
  d: path("M16 10C16 12.2091 14.2091 14 12 14C9.7909 14 8 12.2091 8 10C8 7.7909 9.7909 6 12 6C14.2091 6 16 7.7909 16 10Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="oe-b2sr4m"/><path class="olfib4fzh"/><path class="ia5nl5oqx"/></g>`,
		"fallback": "keyline-icons:eye-check-duotone",
	});
}

export default Component;
