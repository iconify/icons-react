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
		"content": `<style>.k1ayobchu {
  d: path("M12 7H4c-.23 0-.296-.313-.086-.406l7.274-3.233a2 2 0 0 1 1.624 0l7.274 3.233c.21.093.143.406-.086.406zM3 21h18");
}

.k8k5xbcwl {
  stroke-opacity: 0.4;
  d: path("M6 11v6m4-6v6m4-6v6m4-6v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="k8k5xbcwl"/><path class="k1ayobchu"/></g>`,
		"fallback": "coolicons:bank-duocolor",
	});
}

export default Component;
