import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lgz0z6bcd.css';
import '../../css/n/ndauup_rh.css';
import '../../css/a/agenj5bbj.css';
import '../../css/g/gv97-u6oj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lgz0z6bcd"/><path class="ndauup_rh"/><path class="agenj5bbj"/><path class="gv97-u6oj"/></g>`,
		"fallback": "fmicon:smart-home-bulk",
	});
}

export default Component;
