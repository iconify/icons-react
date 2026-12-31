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

.qjbz7bb7f {
  d: path("M11 20L2 20L2 2L20 2L20 11M2 8L20 8M2 14L11 14M8 8L8 20M20.6667 18C20.6667 19.4728 19.4728 20.6667 18 20.6667C16.5272 20.6667 15.3333 19.4728 15.3333 18C15.3333 16.5272 16.5272 15.3333 18 15.3333C19.4728 15.3333 20.6667 16.5272 20.6667 18ZM20.99 18L23 18M20.1142 20.1142L21.5355 21.5355M18 20.99L18 23M15.8858 20.1142L14.4645 21.5355M15.01 18L13 18M15.8858 15.8858L14.4645 14.4645M18 15.01L18 13M20.1142 15.8858L21.5355 14.4645");
}

.xmn6jebwq {
  fill: currentColor;
  d: path("M2 2L20 2L20 8L2 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="xmn6jebwq"/><path class="qjbz7bb7f"/></g>`,
		"fallback": "keyline-icons:table-cog-sharp-fill",
	});
}

export default Component;
