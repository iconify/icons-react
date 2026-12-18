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

.hsc0id5ie {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.5823 14.5L6.5823 20.3333C6.5823 21.3919 5.7245 22.25 4.6662 22.25C3.608 22.25 2.7501 21.3919 2.7501 20.3333L2.75 19.5833M13.9603 16.668L13.9128 16.533C13.6259 15.717 12.8591 15.25 11.9974 15.25C10.9437 15.25 10.081 16.067 10.081 17.117C10.081 19.567 13.9128 17.933 13.9128 20.383C13.9128 21.433 13.0511 22.25 11.9974 22.25C11.1346 22.25 10.3679 21.783 10.081 20.967L10.0335 20.832M17.3157 15.0726L21.3421 22.4274M21.3421 15.0726L17.3157 22.4274");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="hsc0id5ie"/></g>`,
		"fallback": "keyline-icons:file-jsx-sharp-duotone",
	});
}

export default Component;
