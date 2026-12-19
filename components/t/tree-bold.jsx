import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jx1cjjs_r.css';
import '../../css/b/beqadqclv.css';
import '../../css/p/p6age_fja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jx1cjjs_r"/><path class="beqadqclv"/><path class="p6age_fja"/></g>`,
		"fallback": "fmicon:tree-bold",
	});
}

export default Component;
