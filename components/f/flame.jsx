import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sqt5y2bdz.css';
import '../../css/l/l06vcpbdi.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sqt5y2bdz"/><path class="l06vcpbdi"/></g>`,
		"fallback": "kubai-duotone:flame",
	});
}

export default Component;
