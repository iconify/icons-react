import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m21p_hbpw.css';
import '../../css/r/riowbwb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m21p_hbpw"/><path class="riowbwb6y"/></g>`,
		"fallback": "fmicon:wanchain-wan-2-bulk",
	});
}

export default Component;
