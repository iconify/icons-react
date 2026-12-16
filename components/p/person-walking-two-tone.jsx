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
		"content": `<style>.ec2jk3bsy {
  fill: currentColor;
  d: path("M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z");
  stroke: none;
}

.h2azuxm0l {
  stroke-opacity: 0.4;
  d: path("M8.5591 17.8819L8.0278 18.9443C8.0093 18.9814 7.9885 19.0173 7.9655 19.0518L6 22");
}

.iqwxt8bii {
  d: path("M12 8L10.6253 13.4989C10.5467 13.8132 10.6253 14.1462 10.8362 14.3922L13.3725 17.3513C13.4567 17.4495 13.521 17.5631 13.5619 17.6858L15 22M6 14L7.3528 10.3925C7.447 10.1414 7.638 9.9387 7.883 9.8298L12 8L14.2963 11.6741C14.4274 11.8839 14.6317 12.0376 14.8696 12.1056L18 13");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="h2azuxm0l"/><path class="iqwxt8bii"/><path class="ec2jk3bsy"/></g>`,
		"fallback": "keyline-icons:person-walking-two-tone",
	});
}

export default Component;
