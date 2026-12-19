import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t6_067j4c.css';
import '../../css/l/lspk471kk.css';
import '../../css/e/e25llib1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t6_067j4c"/><path class="lspk471kk"/><path class="e25llib1g"/></g>`,
		"fallback": "fmicon:box-bulk",
	});
}

export default Component;
