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
		"content": `<style>.gl0c-ffvw {
  d: path("M12 5V12H6M20.6667 18C20.6667 19.4728 19.4728 20.6667 18 20.6667C16.5272 20.6667 15.3333 19.4728 15.3333 18C15.3333 16.5272 16.5272 15.3333 18 15.3333C19.4728 15.3333 20.6667 16.5272 20.6667 18ZM20.99 18L23 18M20.1142 20.1142L21.5355 21.5355M18 20.99L18 23M15.8858 20.1142L14.4645 21.5355M15.01 18L13 18M15.8858 15.8858L14.4645 14.4645M18 15.01L18 13M20.1142 15.8858L21.5355 14.4645");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jztr-l0tr {
  stroke-opacity: 0.4;
  d: path("M2.4508 8.8672L2.2352 9.8437C2.0789 10.5518 2 11.2748 2 12C2 16.7519 5.3441 20.8476 10 21.798C10.294 21.858 10.5906 21.9047 10.8889 21.9381M21.9381 10.8889C21.9047 10.5906 21.858 10.294 21.798 10C20.8476 5.3441 16.7519 2 12 2C9.241 2 6.6046 3.1399 4.7147 5.1499L4.2582 5.6354M3.4346 1.4564L4.0714 5.9149L8.5301 5.2781");
}
</style><g class="gp_8x1bzb"><path class="jztr-l0tr"/><path class="gl0c-ffvw"/></g>`,
		"fallback": "keyline-icons:history-cog-sharp-two-tone",
	});
}

export default Component;
