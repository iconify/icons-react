import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ojjz_63hr.css';
import '../../css/h/h0dlb6dua.css';
import '../../css/i/itny3mbbj.css';
import '../../css/x/x-u9yrqwa.css';
import '../../css/u/uzef0dwjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ojjz_63hr"/><path class="h0dlb6dua"/><path class="itny3mbbj"/><path class="x-u9yrqwa"/><path class="uzef0dwjw"/></g>`,
		"fallback": "fmicon:blur-outline",
	});
}

export default Component;
