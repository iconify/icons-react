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

.jpwsup5fm {
  d: path("M3.67969 13V11.3333C3.67969 9.20929 4.48059 7.27089 5.79909 5.79919M5.3596 11.3333L3.67969 13L2 11.3333M7.68555 4.2297C8.96375 3.4498 10.4685 3 12.0791 3C15.118 3 17.7801 4.6014 19.2547 7M20.3147 11V11.0014M20.3147 11.0014V12.6667C20.3147 13.8938 20.0464 15.0589 19.5645 16.1079M20.3147 11.0014L21.9995 12.6667M20.3147 11.0014L20.3133 11L18.627 12.6667M18.1934 18.1931C16.6488 19.9148 14.394 21 11.8828 21C8.83219 21 6.15999 19.3986 4.67969 17");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="jpwsup5fm"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:refresh-off-line-duotone",
	});
}

export default Component;
