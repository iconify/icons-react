import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b1wim7z5c.css';
import '../../css/x/xh8kuob9d.css';
import '../../css/z/z3jm_r_bj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b1wim7z5c"/><path class="xh8kuob9d"/><path class="z3jm_r_bj"/></g>`,
		"fallback": "fmicon:theta-theta-bold",
	});
}

export default Component;
