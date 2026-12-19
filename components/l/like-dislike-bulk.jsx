import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lz8x5xbwl.css';
import '../../css/e/eza7l-bwd.css';
import '../../css/z/zd7iar0ct.css';
import '../../css/c/cjxb4mpjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lz8x5xbwl"/><path class="eza7l-bwd"/><path class="zd7iar0ct"/><path class="cjxb4mpjl"/></g>`,
		"fallback": "fmicon:like-dislike-bulk",
	});
}

export default Component;
