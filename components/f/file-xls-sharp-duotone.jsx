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
		"content": `<style>.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.n8ou3bj9q {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.6579 15.0726L6.6834 22.4274M6.6834 15.0726L2.6579 22.4274M10.084 14.5L10.084 22.25L14.6653 22.25M21.2925 16.668L21.245 16.533C20.9582 15.717 20.1916 15.25 19.33 15.25C18.2766 15.25 17.4141 16.067 17.4141 17.117C17.4141 19.567 21.245 17.933 21.245 20.383C21.245 21.433 20.3835 22.25 19.33 22.25C18.4675 22.25 17.7019 21.783 17.4141 20.967L17.3663 20.8317");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="n8ou3bj9q"/></g>`,
		"fallback": "keyline-icons:file-xls-sharp-duotone",
	});
}

export default Component;
