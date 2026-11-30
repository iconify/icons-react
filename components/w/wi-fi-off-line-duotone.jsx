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

.gobvtq5kl {
  d: path("M8.66699 15.8931C10.5079 13.9061 13.4927 13.9061 15.3337 15.8931M5.33301 12.2951C6.56801 10.9621 8.06031 10.0763 9.63741 9.63745M12.8076 9.35156C14.9447 9.54866 17.0313 10.5299 18.6667 12.295M2 8.69688C3.1344 7.47248 4.4136 6.49958 5.7781 5.77808M8.23145 4.77541C12.977 3.36441 18.2711 4.67161 22.0004 8.69691");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.j9howsbgc {
  d: path("M12.0176 19.4644H12.0177");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="j9howsbgc"/><path class="gobvtq5kl"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:wi-fi-off-line-duotone",
	});
}

export default Component;
