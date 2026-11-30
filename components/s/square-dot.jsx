import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vb821ub0y.css';
import '../../css/w/wj82msbsm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="vb821ub0y"/><path transform="translate(-.664 -.664)scale(1.083)" class="wj82msbsm"/></g>`,
		"fallback": "kubai-duotone:square-dot",
	});
}

export default Component;
