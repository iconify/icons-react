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

.s-frppy7f {
  d: path("M5 13L5 5C5 3.8954 5.8954 3 7 3L17 3C18.1046 3 19 3.8954 19 5L19 13M5 7L19 7M3 13L21 13M6 13L18 21M18 13L6 21");
}

.s2v4-wbqo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 8L4 5C4 3.3431 5.3431 2 7 2L17 2C18.6569 2 20 3.3431 20 5L20 8L4 8Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="s2v4-wbqo"/><path class="s-frppy7f"/></g>`,
		"fallback": "keyline-icons:director-chair-two-tone",
	});
}

export default Component;
