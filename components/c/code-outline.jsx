import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g22gxbcmt.css';
import '../../css/k/kfz6bsbkb.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g22gxbcmt"/><path class="kfz6bsbkb"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:code-outline",
	});
}

export default Component;
