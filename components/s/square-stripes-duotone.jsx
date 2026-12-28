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
		"content": `<style>.a9ypr5fux {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.v43kawbwj {
  d: path("M11.5858 2L14.4142 2L2 14.4142L2 11.5858ZM17.5858 2L18 2C18.6969 2 19.3521 2.1782 19.9227 2.4915L2.4915 19.9227C2.1782 19.3521 2 18.6969 2 18L2 17.5858ZM21.5085 4.0773C21.8218 4.6479 22 5.3031 22 6L22 6.4142L6.4142 22L6 22C5.3031 22 4.6479 21.8218 4.0773 21.5085ZM22 9.5858L22 12.4142L12.4142 22L9.5858 22Z");
}
</style><g class="cuyn6tgcc"><path class="a9ypr5fux"/><path class="v43kawbwj"/></g>`,
		"fallback": "keyline-icons:square-stripes-duotone",
	});
}

export default Component;
