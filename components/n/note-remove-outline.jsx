import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v2iwrzeev.css';
import '../../css/b/b0k8qnptj.css';
import '../../css/k/kr334ebaa.css';
import '../../css/l/lr-st5bam.css';
import '../../css/a/al6mx3p2k.css';
import '../../css/t/txo1m3bfj.css';
import '../../css/h/hxhr-9mxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v2iwrzeev"/><path class="b0k8qnptj"/><path class="kr334ebaa"/><path class="lr-st5bam"/><path class="al6mx3p2k"/><path class="txo1m3bfj"/><path class="hxhr-9mxw"/></g>`,
		"fallback": "fmicon:note-remove-outline",
	});
}

export default Component;
