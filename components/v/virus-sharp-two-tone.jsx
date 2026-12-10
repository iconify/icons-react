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
		"content": `<style>.g21u_vb8e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.5 12C18.5 15.5899 15.5899 18.5 12 18.5C8.4101 18.5 5.5 15.5899 5.5 12C5.5 8.4101 8.4101 5.5 12 5.5C15.5899 5.5 18.5 8.4101 18.5 12Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o2g03kuww {
  fill: currentColor;
  d: path("M12 10.5C12.8284 10.5 13.5 11.1716 13.5 12C13.5 12.8284 12.8284 13.5 12 13.5C11.1716 13.5 10.5 12.8284 10.5 12C10.5 11.1716 11.1716 10.5 12 10.5Z");
  stroke: none;
}

.u-l326-6l {
  d: path("M12 6.5C15.0376 6.5 17.5 8.9624 17.5 12C17.5 15.0376 15.0376 17.5 12 17.5C8.9624 17.5 6.5 15.0376 6.5 12C6.5 8.9624 8.9624 6.5 12 6.5ZM17.5 12L22 12M22 10L22 14M15.8891 15.8891L19.0711 19.0711M20.0711 18.0711L18.0711 20.0711M12 17.5L12 22M14 22L10 22M8.1109 15.8891L4.9289 19.0711M5.9289 20.0711L3.9289 18.0711M6.5 12L2 12M2 14L2 10M8.1109 8.1109L4.9289 4.9289M3.9289 5.9289L5.9289 3.9289M12 6.5L12 2M10 2L14 2M15.8891 8.1109L19.0711 4.9289M18.0711 3.9289L20.0711 5.9289");
}
</style><g class="gp_8x1bzb"><path class="g21u_vb8e"/><path class="u-l326-6l"/><path class="o2g03kuww"/></g>`,
		"fallback": "keyline-icons:virus-sharp-two-tone",
	});
}

export default Component;
