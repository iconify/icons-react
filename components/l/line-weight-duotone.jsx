import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lnxgh54yf.css';
import '../../css/j/jnciffytk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lnxgh54yf secondary"/><path class="jnciffytk primary"/></g>`,
		"fallback": "iconaut:line-weight-duotone",
	});
}

export default Component;
