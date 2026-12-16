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
		"content": `<style>.d4f4xyb6a {
  fill: currentColor;
  d: path("M19 3C19 4.1046 18.1046 5 17 5C15.8954 5 15 4.1046 15 3C15 1.8954 15.8954 1 17 1C18.1046 1 19 1.8954 19 3Z");
  stroke: none;
}

.dfnx29bmv {
  d: path("M16 8L14.6253 13.4989C14.5467 13.8132 14.6253 14.1462 14.8362 14.3922L17.3725 17.3513C17.4567 17.4495 17.521 17.5631 17.5619 17.6858L19 22M10 14L11.3528 10.3925C11.447 10.1414 11.638 9.9387 11.883 9.8298L16 8L18.2963 11.6741C18.4274 11.8839 18.6317 12.0376 18.8696 12.1056L22 13M2 6L8 6M2 10L5 10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xbzz2tbfb {
  stroke-opacity: 0.4;
  d: path("M12.5591 17.8819L12.0278 18.9443C12.0093 18.9814 11.9885 19.0173 11.9655 19.0518L10 22");
}
</style><g class="nrj6p8qat"><path class="xbzz2tbfb"/><path class="dfnx29bmv"/><path class="d4f4xyb6a"/></g>`,
		"fallback": "keyline-icons:person-walking-fast-two-tone",
	});
}

export default Component;
