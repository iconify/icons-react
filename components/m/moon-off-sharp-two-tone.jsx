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
		"content": `<style>.g4zalybhn {
  d: path("M12.4723 11.5277C14.7794 13.8348 18.4523 14.0382 21 12C21 16.9706 16.9706 21 12 21C9.5147 21 7.2647 19.9927 5.636 18.364M22.2929 1.7071L1.7071 22.2929");
}

.g7qd0y79k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M13.1794 10.8206C15.2163 12.8575 18.126 13.0186 20.3753 11.2191C21.0301 10.6953 22 11.1615 22 12C22 17.3848 17.3848 22 12 22C9.3076 22 6.8076 20.8462 4.9807 19.0193L13.1794 10.8206ZM3.3816 16.9616C2.5072 15.4857 2 13.7851 2 12C2 6.6152 6.6152 2 12 2C12.8385 2 13.3047 2.9699 12.7809 3.6247C11.577 5.1295 11.2506 6.9299 11.7764 8.5667L3.3816 16.9616Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="g7qd0y79k"/><path class="g4zalybhn"/></g>`,
		"fallback": "keyline-icons:moon-off-sharp-two-tone",
	});
}

export default Component;
