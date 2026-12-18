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

.pj3l1wbql {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M4.2556 14.5L4.2556 21C4.2556 21.6904 3.6947 22.25 3.0029 22.25C2.311 22.25 1.7501 21.6904 1.7501 21L1.75 20.25M7.6463 22.3435L8.9158 15.25L9.918 15.25L11.1875 22.3435M7.9387 20.71L10.8951 20.71M13.5058 15.1513L14.954 22.25L16.4023 15.1513M18.7206 22.3435L19.9901 15.25L20.9923 15.25L22.2617 22.3435M19.0129 20.71L21.9694 20.71");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="pj3l1wbql"/></g>`,
		"fallback": "keyline-icons:file-java-sharp-duotone",
	});
}

export default Component;
