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

.jpo7_pb2a {
  d: path("M2 21L22 21");
}

.p5f-jcg0j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3C4 2.4477 4.4477 2 5 2L19 2C19.5523 2 20 2.4477 20 3L20 9C20 9.2422 19.9121 9.4762 19.7526 9.6585L12.7526 17.6585C12.5627 17.8755 12.2884 18 12 18C11.7116 18 11.4373 17.8755 11.2474 17.6585L4.2474 9.6585C4.0879 9.4762 4 9.2422 4 9Z");
  stroke: none;
}

.wykzlzlyi {
  fill: currentColor;
  d: path("M20 8L20 9C20 9.2422 19.9121 9.4762 19.7526 9.6585L12.7526 17.6585C12.5627 17.8755 12.2884 18 12 18C11.7116 18 11.4373 17.8755 11.2474 17.6585L4.2474 9.6585C4.0879 9.4762 4 9.2422 4 9L4 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="p5f-jcg0j"/><path class="wykzlzlyi"/><path class="jpo7_pb2a"/></g>`,
		"fallback": "keyline-icons:nozzle-sharp-duotone",
	});
}

export default Component;
