import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y9_k16wuo.css';
import '../../css/y/yvv80bctu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y9_k16wuo"/><path class="yvv80bctu"/></g>`,
		"fallback": "fmicon:award-bold",
	});
}

export default Component;
