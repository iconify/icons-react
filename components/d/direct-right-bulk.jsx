import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yp7pb39fv.css';
import '../../css/z/zs-6ptb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yp7pb39fv"/><path class="zs-6ptb9y"/></g>`,
		"fallback": "fmicon:direct-right-bulk",
	});
}

export default Component;
