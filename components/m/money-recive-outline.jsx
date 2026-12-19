import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ao_cbbbmt.css';
import '../../css/l/lyq4aubpg.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/t/tq1arj5dj.css';
import '../../css/o/o9llizbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ao_cbbbmt"/><path class="lyq4aubpg"/><path class="jm7g4tbqq"/><path class="tq1arj5dj"/><path class="o9llizbjx"/></g>`,
		"fallback": "fmicon:money-recive-outline",
	});
}

export default Component;
