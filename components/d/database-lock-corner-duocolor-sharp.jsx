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
		"content": `<style>.guhbyji3p {
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3c.643 0 1.262-.051 1.842-.144M15 10.343V6M3 11c0 1.657 2.686 3 6 3c.893 0 1.741-.098 2.503-.273");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.palwwpbqi {
  stroke-opacity: 0.4;
  d: path("M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><g class="nrj6p8qat"><path class="palwwpbqi"/><path class="guhbyji3p"/></g>`,
		"fallback": "coolicons:database-lock-corner-duocolor-sharp",
	});
}

export default Component;
