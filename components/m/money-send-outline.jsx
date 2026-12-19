import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lrtx_vbvg.css';
import '../../css/l/lyq4aubpg.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/w/ww_q-2b0a.css';
import '../../css/o/o9llizbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lrtx_vbvg"/><path class="lyq4aubpg"/><path class="jm7g4tbqq"/><path class="ww_q-2b0a"/><path class="o9llizbjx"/></g>`,
		"fallback": "fmicon:money-send-outline",
	});
}

export default Component;
