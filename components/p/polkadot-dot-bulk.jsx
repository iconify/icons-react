import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/es85b_b7a.css';
import '../../css/x/xg1bw0b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="es85b_b7a"/><path class="xg1bw0b3q"/></g>`,
		"fallback": "fmicon:polkadot-dot-bulk",
	});
}

export default Component;
