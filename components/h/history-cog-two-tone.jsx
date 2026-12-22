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
		"content": `<style>.lqs7d8bmc {
  stroke-opacity: 0.4;
  d: path("M2.2352 9.8437C2.0789 10.5518 2 11.2748 2 12C2 16.7519 5.3441 20.8476 10 21.798M21.798 10C20.8476 5.3441 16.7519 2 12 2C9.241 2 6.6046 3.1399 4.7147 5.1499M3.5572 2.315L4.0008 5.42C4.0398 5.6934 4.2931 5.8833 4.5665 5.8443L7.6715 5.4007");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vfnrsj8gt {
  d: path("M12 6V12H7M20.6667 18C20.6667 19.4728 19.4728 20.6667 18 20.6667C16.5272 20.6667 15.3333 19.4728 15.3333 18C15.3333 16.5272 16.5272 15.3333 18 15.3333C19.4728 15.3333 20.6667 16.5272 20.6667 18ZM21.5417 18L22 18M20.5043 20.5043L20.8284 20.8284M18 21.5417L18 22M15.4957 20.5043L15.1716 20.8284M14.4583 18L14 18M15.4957 15.4957L15.1716 15.1716M18 14.4583L18 14M20.5043 15.4957L20.8284 15.1716");
}
</style><g class="nrj6p8qat"><path class="lqs7d8bmc"/><path class="vfnrsj8gt"/></g>`,
		"fallback": "keyline-icons:history-cog-two-tone",
	});
}

export default Component;
