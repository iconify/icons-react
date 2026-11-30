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

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jgah0ilto {
  d: path("M3.1716 3.1716C2 4.3431 2 6.2288 2 10V11C2 13.8284 2 15.2426 2.8787 16.1213C3.7574 17 5.1716 17 7.99999 17H16.0012C16.3552 17 16.687 17 16.9983 16.9983M20.1566 16.7006C20.5431 16.5713 20.8567 16.3863 21.1217 16.1213C22.0004 15.2426 22.0004 13.8284 22.0004 11V10C22.0004 6.2288 22.0004 4.3431 20.8288 3.1716C19.6573 2 17.7716 2 14.0004 2H10.0004C8.11032 2 6.69382 2 5.60352 2.1475M16 22H8M12 17V22M21.9831 13H16.4551M13 13H2.01733");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="jgah0ilto"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:monitor-off-line-duotone",
	});
}

export default Component;
