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
		"content": `<style>.ewwma3boy {
  d: path("M7.05 5.05a7 7 0 0 0 9.9 9.9m1.988-4.012q.061-.46.062-.938a7 7 0 0 0-7.938-6.938");
}

.nhtf-rbim {
  stroke-opacity: 0.4;
  d: path("M9.879 7.879a3 3 0 0 0 4.243 4.243M12 17v4m-4 0h8M4 2l18 18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nhtf-rbim"/><path class="ewwma3boy"/></g>`,
		"fallback": "coolicons:webcam-off-duocolor-sharp",
	});
}

export default Component;
