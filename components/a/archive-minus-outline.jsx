import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_uq9obbi.css';
import '../../css/m/m8wc-vbqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t_uq9obbi"/><path class="m8wc-vbqp"/></g>`,
		"fallback": "fmicon:archive-minus-outline",
	});
}

export default Component;
