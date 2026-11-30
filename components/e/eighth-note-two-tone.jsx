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
		"content": `<style>.j2tks7hpj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 18C13 20.2091 11.2091 22 9 22C6.7909 22 5 20.2091 5 18C5 15.7909 6.7909 14 9 14C11.2091 14 13 15.7909 13 18Z");
  stroke: none;
}

.kz505p-ym {
  d: path("M12 18C12 19.6569 10.6569 21 9 21C7.3431 21 6 19.6569 6 18C6 16.3431 7.3431 15 9 15C10.6569 15 12 16.3431 12 18ZM12 18L12 4C12 3.4477 12.4477 3 13 3C13.2652 3 13.5196 3.1054 13.7071 3.2929L17.1213 6.7071C17.6839 7.2697 18 8.0328 18 8.8284L18 11");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="j2tks7hpj"/><path class="kz505p-ym"/></g>`,
		"fallback": "keyline-icons:eighth-note-two-tone",
	});
}

export default Component;
