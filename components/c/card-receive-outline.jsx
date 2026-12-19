import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/regrhun4m.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/v/vusha3bag.css';
import '../../css/s/s_p_5fzfj.css';
import '../../css/z/zrgx3gtvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="regrhun4m"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="vusha3bag"/><path class="s_p_5fzfj"/><path class="zrgx3gtvl"/></g>`,
		"fallback": "fmicon:card-receive-outline",
	});
}

export default Component;
