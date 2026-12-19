import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oj9ogvuto.css';
import '../../css/m/mt56s_80w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oj9ogvuto"/><path class="mt56s_80w"/></g>`,
		"fallback": "fmicon:paypal-outline",
	});
}

export default Component;
