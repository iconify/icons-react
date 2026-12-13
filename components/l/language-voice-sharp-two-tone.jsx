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
		"content": `<style>.e9r3yzbpl {
  d: path("M2 4L2 9M6 1L6 12M10 4L10 9");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uk-urv4fa {
  stroke-opacity: 0.4;
  d: path("M15 11L19 11M11 15L23 15M14 15C14.4767 16.1439 15.5203 18.0076 17 19.543C18.1074 20.6922 19.459 21.6576 21 22L21.1071 22.0238M20 15C19.5234 16.1439 18.4797 18.0076 17 19.543C15.8926 20.6922 14.541 21.6576 13 22L12.8929 22.0238");
}
</style><g class="gp_8x1bzb"><path class="e9r3yzbpl"/><path class="uk-urv4fa"/></g>`,
		"fallback": "keyline-icons:language-voice-sharp-two-tone",
	});
}

export default Component;
