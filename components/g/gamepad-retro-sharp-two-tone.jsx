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
		"content": `<style>.akwq1jbfo {
  d: path("M2 9L22 9L22 21L2 21ZM6 15L12 15M9 12L9 18M12 9L12 3L19 3");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nwsaubbxm {
  fill: currentColor;
  d: path("M16.6464 13.1464C16.8417 12.9512 17.1583 12.9512 17.3536 13.1464L17.8536 13.6464C18.0488 13.8417 18.0488 14.1583 17.8536 14.3536L17.3536 14.8536C17.1583 15.0488 16.8417 15.0488 16.6464 14.8536L16.1464 14.3536C15.9512 14.1583 15.9512 13.8417 16.1464 13.6464ZM14.3964 16.1464C14.5917 15.9512 14.9083 15.9512 15.1036 16.1464L15.6036 16.6464C15.7988 16.8417 15.7988 17.1583 15.6036 17.3536L15.1036 17.8536C14.9083 18.0488 14.5917 18.0488 14.3964 17.8536L13.8964 17.3536C13.7012 17.1583 13.7012 16.8417 13.8964 16.6464Z");
  stroke: none;
}

.zal6hbbhb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1 9C1 8.4477 1.4477 8 2 8L22 8C22.5523 8 23 8.4477 23 9L23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zal6hbbhb"/><path class="akwq1jbfo"/><path class="nwsaubbxm"/></g>`,
		"fallback": "keyline-icons:gamepad-retro-sharp-two-tone",
	});
}

export default Component;
