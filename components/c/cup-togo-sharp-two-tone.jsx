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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u9mdtcbdz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.6385 7L18.163 1.7304C18.0421 1.2985 17.6484 1 17.2 1L6.8 1C6.3516 1 5.9579 1.2985 5.837 1.7304L4.3615 7L3.6911 7L5.7088 22.1322C5.775 22.629 6.1988 23 6.7 23L17.3 23C17.8012 23 18.225 22.629 18.2912 22.1322L20.3089 7Z");
  stroke: none;
}

.xu5h9_bdg {
  d: path("M5.4 7L6.8 2L17.2 2L18.6 7M3 7L21 7M4.7 7L6.7 22L17.3 22L19.3 7M5.2333 11L18.7667 11M6.0333 17L17.9667 17M9.7444 11L10.0111 17M14.2556 11L13.9889 17");
}
</style><g class="gp_8x1bzb"><path class="u9mdtcbdz"/><path class="xu5h9_bdg"/></g>`,
		"fallback": "keyline-icons:cup-togo-sharp-two-tone",
	});
}

export default Component;
