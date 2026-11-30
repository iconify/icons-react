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
		"content": `<style>.n_k9tyn3a {
  stroke-opacity: 0.4;
  d: path("M3 6C3 4.3431 4.3431 3 6 3M10.5 3H13.5M18 3C19.6569 3 21 4.3431 21 6M21 10.5V13.5M21 18C21 19.6569 19.6569 21 18 21");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v4op7iper {
  d: path("M12.2426 11.7574L16.4 7.6M13 7H16.5C16.7761 7 17 7.2239 17 7.5V11");
}

.ywkkg5bou {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.1213 13.8787C10.6631 14.4205 11 15.1718 11 16L11 19C11 20.6569 9.6569 22 8 22L5 22C3.3431 22 2 20.6569 2 19L2 16C2 14.3431 3.3431 13 5 13L8 13C8.8282 13 9.5795 13.3369 10.1213 13.8787Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="ywkkg5bou"/><path class="n_k9tyn3a"/><path class="v4op7iper"/></g>`,
		"fallback": "keyline-icons:scaling-duotone",
	});
}

export default Component;
