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
		"content": `<style>.bfn1vsbfa {
  stroke-opacity: 0.4;
  d: path("M7 13L8 3h8l1 10");
}

.gjod9-oeu {
  d: path("M5 13h14v4H5Zm2 4v4m10-4v4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="bfn1vsbfa"/><path class="gjod9-oeu"/></g>`,
		"fallback": "coolicons:chair-duocolor-sharp",
	});
}

export default Component;
