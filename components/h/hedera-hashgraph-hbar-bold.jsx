import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j5_jfllvb.css';
import '../../css/x/xk8n0dsyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j5_jfllvb"/><path class="xk8n0dsyl"/></g>`,
		"fallback": "fmicon:hedera-hashgraph-hbar-bold",
	});
}

export default Component;
