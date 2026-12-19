import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/es85b_b7a.css';
import '../../css/g/g14y6hbwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="es85b_b7a"/><path class="g14y6hbwt"/></g>`,
		"fallback": "fmicon:polkadot-dot-outline",
	});
}

export default Component;
