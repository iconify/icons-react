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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dsu-w6b5i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 1L20 1C20.5523 1 21 1.4477 21 2L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1Z");
}

.usf2qibgh {
  d: path("M19 5L19 7L5 7L5 5ZM14.8284 17.8284C14.1057 18.5512 13.1043 19 12 19C9.7908 19 8 17.2092 8 15C8 14.1346 8.2807 13.2924 8.8 12.6L11.2 9.4C11.3889 9.1482 11.6852 9 12 9C12.3148 9 12.6111 9.1482 12.8 9.4L15.2 12.6C15.7193 13.2924 16 14.1346 16 15C16 16.1043 15.5512 17.1057 14.8284 17.8284Z");
}
</style><g class="cuyn6tgcc"><path class="dsu-w6b5i"/><path class="usf2qibgh"/></g>`,
		"fallback": "keyline-icons:dishwasher-sharp-duotone",
	});
}

export default Component;
