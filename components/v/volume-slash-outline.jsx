import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vrbvpbc2h.css';
import '../../css/x/xtlt5qbhu.css';
import '../../css/n/nio-0lx6n.css';
import '../../css/j/jjogqknsf.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vrbvpbc2h"/><path class="xtlt5qbhu"/><path class="nio-0lx6n"/><path class="jjogqknsf"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:volume-slash-outline",
	});
}

export default Component;
