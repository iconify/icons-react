import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ugsmloa8q.css';
import '../../css/x/xs29a3bwf.css';
import '../../css/n/nby9rnbso.css';
import '../../css/e/ej98ckbbw.css';
import '../../css/h/hotsuxbbb.css';
import '../../css/y/ygz77gwzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ugsmloa8q"/><path class="xs29a3bwf"/><path class="nby9rnbso"/><path class="ej98ckbbw"/><path class="hotsuxbbb"/><path class="ygz77gwzo"/></g>`,
		"fallback": "fmicon:radio-bulk",
	});
}

export default Component;
