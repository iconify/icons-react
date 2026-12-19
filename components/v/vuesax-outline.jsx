import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bkpt4hpwu.css';
import '../../css/t/tgvrnfofm.css';
import '../../css/x/xrg18ccqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bkpt4hpwu"/><path class="tgvrnfofm"/><path class="xrg18ccqn"/></g>`,
		"fallback": "fmicon:vuesax-outline",
	});
}

export default Component;
