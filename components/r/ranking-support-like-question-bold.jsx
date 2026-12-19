import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lhhaiucvg.css';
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
		"content": `<g class="cuyn6tgcc"><path class="lhhaiucvg"/><path class="ngrp9cvhp"/><path class="sxs9sgcfc"/><path class="lchi3kbkh"/></g>`,
		"fallback": "fmicon:ranking-support-like-question-bold",
	});
}

export default Component;
