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
		"content": `<style>.bayw8_bzc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13.757 15.219L15.879 13.097C16.441 12.535 17.204 12.219 18 12.219C19.657 12.219 21 13.562 21 15.219C21 16.014 20.684 16.777 20.121 17.34L15.879 21.583C15.758 21.703 15.609 21.791 15.445 21.837L11.492 22.962C11.403 22.987 11.311 23 11.219 23C10.667 23 10.219 22.552 10.219 22C10.219 21.907 10.232 21.815 10.257 21.726L11.381 17.773C11.428 17.61 11.515 17.46 11.636 17.34L13.757 15.219Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ye8bw7duy {
  d: path("M20 8L14 2L4 2L4 22L8.2 22M14 2L14 8L20 8M19.4142 16.6329L15.1715 20.8755L11.2189 21.9998L12.3431 18.0471L16.5858 13.8044C16.9609 13.4294 17.4696 13.2186 18 13.2186C19.1046 13.2186 20 14.1141 20 15.2186C20 15.7491 19.7893 16.2578 19.4142 16.6329Z");
}
</style><g class="gp_8x1bzb"><path class="bayw8_bzc"/><path class="ye8bw7duy"/></g>`,
		"fallback": "keyline-icons:file-pen-sharp-two-tone",
	});
}

export default Component;
