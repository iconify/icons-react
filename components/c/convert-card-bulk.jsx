import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s0xru1e6m.css';
import '../../css/v/vpkpetbtg.css';
import '../../css/x/xdcsd-blj.css';
import '../../css/p/p4rur1byo.css';
import '../../css/t/tuq3ts8ik.css';
import '../../css/u/u1jv8d0dc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="s0xru1e6m"/><path clip-rule="evenodd" class="vpkpetbtg"/><path class="xdcsd-blj"/><path class="p4rur1byo"/><path class="tuq3ts8ik"/><path class="u1jv8d0dc"/></g>`,
		"fallback": "fmicon:convert-card-bulk",
	});
}

export default Component;
