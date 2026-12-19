import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ul-spkhlj.css';
import '../../css/x/xjk7mj0_v.css';
import '../../css/z/zf2q8w-qb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ul-spkhlj"/><path class="xjk7mj0_v"/><path class="zf2q8w-qb"/></g>`,
		"fallback": "fmicon:clipboard-bulk",
	});
}

export default Component;
