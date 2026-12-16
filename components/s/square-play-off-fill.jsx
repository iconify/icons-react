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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pl3es4m9x {
  fill: currentColor;
  d: path("M20.8284 20.8284C20.0783 21.5786 19.0609 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 6C2 4.9391 2.4214 3.9217 3.1716 3.1716L7.8812 7.8812C7.6099 8.2317 7.4627 8.6623 7.4627 9.1055L7.4627 14.8945C7.4627 15.999 8.3581 16.8945 9.4627 16.8945C9.8376 16.8945 10.2049 16.7891 10.5227 16.5905L14.2567 14.2567ZM8.6569 2L18 2C20.2091 2 22 3.7909 22 6L22 15.3431C22 15.8954 21.5523 16.3431 21 16.3431C20.7348 16.3431 20.4804 16.2378 20.2929 16.0503L7.9497 3.7071C7.7622 3.5196 7.6569 3.2652 7.6569 3C7.6569 2.4477 8.1046 2 8.6569 2Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="pl3es4m9x"/><path class="ayo73pbzj"/></g>`,
		"fallback": "keyline-icons:square-play-off-fill",
	});
}

export default Component;
