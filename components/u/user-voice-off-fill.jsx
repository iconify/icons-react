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

.wi8q2ebex {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5648 16.5648C16.8462 17.3232 17 18.1436 17 19L17 20C17 21.105 16.105 22 15 22L3 22C1.895 22 1 21.105 1 20L1 19C1 15.134 4.134 12 8 12L10 12C10.8564 12 11.6768 12.1538 12.4352 12.4352ZM6.8617 2.619C7.4802 2.227 8.2136 2 9 2C11.209 2 13 3.791 13 6C13 6.7864 12.773 7.5198 12.381 8.1383Z");
  stroke: none;
}

.wzjzkdbyj {
  d: path("M17.485 3C17.826 3.964 18 4.978 18 6C18 7.022 17.826 8.036 17.485 9M21.649 3C21.882 3.983 22 4.99 22 6C22 8.282 21.399 10.524 20.258 12.5M2 2L22 22");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="wi8q2ebex"/><path class="wzjzkdbyj"/></g>`,
		"fallback": "keyline-icons:user-voice-off-fill",
	});
}

export default Component;
