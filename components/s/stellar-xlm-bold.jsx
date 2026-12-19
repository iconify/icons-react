import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xti9ozb5l.css';
import '../../css/b/b7_stobrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xti9ozb5l"/><path class="b7_stobrc"/></g>`,
		"fallback": "fmicon:stellar-xlm-bold",
	});
}

export default Component;
