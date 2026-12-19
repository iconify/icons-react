import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xjlhgn6jt.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';
import '../../css/p/pwansmsmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xjlhgn6jt"/><path class="yamg4jbks"/><path class="u4_561ami"/><path class="pwansmsmu"/></g>`,
		"fallback": "fmicon:money-remove-bulk",
	});
}

export default Component;
