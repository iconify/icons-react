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
		"content": `<style>.g2u3clbzs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 1C18.0753 1 23 5.9247 23 12C23 18.0753 18.0753 23 12 23C5.9247 23 1 18.0753 1 12C1 5.9247 5.9247 1 12 1Z");
  stroke: none;
}

.i0w2jxb7p {
  d: path("M14.4 8.8C13.7076 8.2807 12.8655 8 12 8C9.7909 8 8 9.7909 8 12C8 14.2091 9.7909 16 12 16C12.8655 16 13.7076 15.7193 14.4 15.2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uk-eumb3f {
  d: path("M12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2Z");
}
</style><g class="nrj6p8qat"><path class="g2u3clbzs"/><path class="uk-eumb3f"/><path class="i0w2jxb7p"/></g>`,
		"fallback": "keyline-icons:copyright-two-tone",
	});
}

export default Component;
