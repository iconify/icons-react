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
		"content": `<style>.sysx9fb0p {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18ZM17.4142 4L14.5858 4L12 6.5858L9.4142 4L6.5858 4L10.5858 8L8 10.5858L4 6.5858L4 9.4142L6.5858 12L4 14.5858L4 17.4142L8 13.4142L10.5858 16L6.5858 20L9.4142 20L12 17.4142L14.5858 20L17.4142 20L13.4142 16L16 13.4142L20 17.4142L20 14.5858L17.4142 12L20 9.4142L20 6.5858L16 10.5858L13.4142 8ZM12 9.4142L9.4142 12L12 14.5858L14.5858 12Z");
}
</style><path clip-rule="evenodd" class="sysx9fb0p"/>`,
		"fallback": "keyline-icons:square-lattice-fill",
	});
}

export default Component;
