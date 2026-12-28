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
		"content": `<style>.kqj6334jq {
  d: path("M8 2.5C8 2.2239 8.2239 2 8.5 2L15.5 2C15.7761 2 16 2.2239 16 2.5L16 6.7929C16 6.9255 15.9473 7.0527 15.8536 7.1464L13.1464 9.8536C13.0527 9.9473 12.9255 10 12.7929 10L11.2071 10C11.0745 10 10.9473 9.9473 10.8536 9.8536L8.1464 7.1464C8.0527 7.0527 8 6.9255 8 6.7929ZM2 4L8 4M16 4L22 4M8 14L16 14M6 18L18 18M4 22L20 22");
}

.nbgaxv6hz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2.5C7 1.6716 7.6716 1 8.5 1L15.5 1C16.3284 1 17 1.6716 17 2.5L17 6.7929C17 7.1907 16.842 7.5722 16.5607 7.8536L13.8536 10.5607C13.5722 10.842 13.1907 11 12.7929 11L11.2071 11C10.8093 11 10.4278 10.842 10.1464 10.5607L7.4393 7.8536C7.158 7.5722 7 7.1907 7 6.7929Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nbgaxv6hz"/><path class="kqj6334jq"/></g>`,
		"fallback": "keyline-icons:printer-3d-two-tone",
	});
}

export default Component;
