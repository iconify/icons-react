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
		"content": `<style>.f23ig2q5w {
  stroke-opacity: 0.4;
  d: path("M12 11q1.5 1 3 1v1c0 2-1 3-3 4c-2-1-3-2-3-4v-1q1.5 0 3-1");
}

.is_4m5cif {
  d: path("m12 3l8 7v11H4V10z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="f23ig2q5w"/><path class="is_4m5cif"/></g>`,
		"fallback": "coolicons:house-shield-duocolor-sharp",
	});
}

export default Component;
