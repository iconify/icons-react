import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xpfa_qbbk.css';
import '../../css/s/s6w4_tq6v.css';
import '../../css/y/y796nvbap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xpfa_qbbk"/><path class="s6w4_tq6v"/><path class="y796nvbap"/></g>`,
		"fallback": "fmicon:information-outline",
	});
}

export default Component;
