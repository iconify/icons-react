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

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}

.uepouyzyt {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 14.4991L1.75 22.9991M5.3338 14.4991L5.3338 22.9991M1.75 18.7491L5.3338 18.7491M12.4833 15.2491L8.9175 15.2491L8.9175 22.2491L12.4833 22.2491M8.9175 18.7491L11.9202 18.7491M15.3171 14.4991L15.3171 22.9991M22.3542 16.3091L22.245 16.1241C21.8397 15.4377 21.0127 15.1029 20.229 15.308C19.4453 15.513 18.9005 16.2068 18.9008 16.9991L18.9008 20.4991C18.9005 21.2915 19.4453 21.9853 20.229 22.1903C21.0127 22.3954 21.8397 22.0606 22.245 21.3741L22.3542 21.1892");
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="uepouyzyt"/></g>`,
		"fallback": "keyline-icons:file-heic-sharp-duotone",
	});
}

export default Component;
