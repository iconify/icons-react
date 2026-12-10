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
		"content": `<style>.cuf-oibmn {
  d: path("M17.5 12L22 12M22 11L22 13M15.8891 15.8891L19.0711 19.0711M19.7782 18.364L18.364 19.7782M12 17.5L12 22M13 22L11 22M8.1109 15.8891L4.9289 19.0711M5.636 19.7782L4.2218 18.364M6.5 12L2 12M2 13L2 11M8.1109 8.1109L4.9289 4.9289M4.2218 5.636L5.636 4.2218M12 6.5L12 2M11 2L13 2M15.8891 8.1109L19.0711 4.9289M18.364 4.2218L19.7782 5.636");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zwbt6vbju {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M18.5 12C18.5 15.5899 15.5899 18.5 12 18.5C8.4101 18.5 5.5 15.5899 5.5 12C5.5 8.4101 8.4101 5.5 12 5.5C15.5899 5.5 18.5 8.4101 18.5 12ZM12 10.5C11.1716 10.5 10.5 11.1716 10.5 12C10.5 12.8284 11.1716 13.5 12 13.5C12.8284 13.5 13.5 12.8284 13.5 12C13.5 11.1716 12.8284 10.5 12 10.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="zwbt6vbju"/><path class="cuf-oibmn"/></g>`,
		"fallback": "keyline-icons:virus-fill",
	});
}

export default Component;
