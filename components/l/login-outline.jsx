import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rahjg77-c.css';
import '../../css/j/j-mkjk_cn.css';
import '../../css/y/yfik5wbdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rahjg77-c"/><path class="j-mkjk_cn"/><path class="yfik5wbdp"/></g>`,
		"fallback": "fmicon:login-outline",
	});
}

export default Component;
