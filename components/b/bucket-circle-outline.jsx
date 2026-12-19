import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5f4p0c8t.css';
import '../../css/j/jcoc5tbyn.css';
import '../../css/e/e7lwyebgf.css';
import '../../css/w/w3sbvxkyz.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x5f4p0c8t"/><path class="jcoc5tbyn"/><path class="e7lwyebgf"/><path class="w3sbvxkyz"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:bucket-circle-outline",
	});
}

export default Component;
