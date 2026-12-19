import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/ca5p4gt9v.css';
import '../../css/n/ngrp9cvhp.css';
import '../../css/s/sxs9sgcfc.css';
import '../../css/l/lchi3kbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ca5p4gt9v"/><path class="ngrp9cvhp"/><path class="sxs9sgcfc"/><path class="lchi3kbkh"/></g>`,
		"fallback": "fmicon:ranking-support-like-question-outline",
	});
}

export default Component;
