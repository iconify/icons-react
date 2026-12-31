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
		"content": `<style>.dx5hlgb3y {
  fill: currentColor;
  d: path("m12.351 2.064l8 3A1 1 0 0 1 21 6v5a1 1 0 0 1-2 0V7.443l-2 .75V9A5 5 0 0 1 7 9v-.807L3.649 6.936a1 1 0 0 1 0-1.872l8-3a1 1 0 0 1 .702 0m0 7.872a1 1 0 0 1-.702 0L9 8.943V9a3 3 0 1 0 6 0v-.057ZM20 22H4a1 1 0 0 1-1-1c0-.829.336-1.577.865-2.203c.552-.651 1.272-1.14 2.031-1.52C7.741 16.355 9.953 16 12 16s4.259.355 6.104 1.277c.759.38 1.479.869 2.031 1.52c.529.626.865 1.374.865 2.203a1 1 0 0 1-1 1");
}
</style><path class="dx5hlgb3y"/>`,
		"fallback": "coolicons:user-graduate-fill-sharp",
	});
}

export default Component;
