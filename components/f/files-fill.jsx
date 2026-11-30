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
		"content": `<style>.dlj67dbqw {
  d: path("M15.2361 3C14.6669 2.3637 13.8537 2 13 2H6C4.3431 2 3 3.3431 3 5V14C3 14.8537 3.3637 15.6669 4 16.2361");
}

.f8-nw-b2m {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M7 14.5L7 19C7 21.2092 8.7908 23 11 23L18 23C20.2092 23 22 21.2092 22 19L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L11 6C8.7908 6 7 7.7908 7 10ZM15 10L15 8.4142L19.5858 13L18 13C16.3431 13 15 11.6568 15 10Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dlj67dbqw"/><path clip-rule="evenodd" class="f8-nw-b2m"/></g>`,
		"fallback": "keyline-icons:files-fill",
	});
}

export default Component;
