import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m3a_3pb6s.css';
import '../../css/v/v9wmvyfoa.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m3a_3pb6s"/><path class="v9wmvyfoa"/></g>`,
		"fallback": "pullo:clipboard-x-duotone",
	});
}

export default Component;
