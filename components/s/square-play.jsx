import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vb821ub0y.css';
import '../../css/a/a13jkxywa.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="vb821ub0y"/><path transform="translate(-.664 -.664)scale(1.083)" class="a13jkxywa"/></g>`,
		"fallback": "kubai-duotone:square-play",
	});
}

export default Component;
