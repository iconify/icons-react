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
		"content": `<style>.mo2gsr7ia {
  d: path("M6.5 11C6.5 10.4477 6.9477 10 7.5 10L7.9059 10C8.2721 10 8.609 9.7998 8.7841 9.4782L10.1218 7.0218C10.6174 6.1116 12 6.4636 12 7.5L12 16.5C12 17.5364 10.6174 17.8884 10.1218 16.9782L8.7841 14.5218C8.609 14.2002 8.2721 14 7.9059 14L7.5 14C6.9477 14 6.5 13.5523 6.5 13ZM16 8.2251C16.9634 9.2459 17.5 10.5964 17.5 12C17.5 13.4036 16.9634 14.7541 16 15.7749");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t8drw368i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="t8drw368i"/><path class="mo2gsr7ia"/></g>`,
		"fallback": "keyline-icons:circle-volume-low-duotone",
	});
}

export default Component;
