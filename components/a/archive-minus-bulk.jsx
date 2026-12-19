import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hxexnibdp.css';
import '../../css/t/t_uq9obbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hxexnibdp"/><path class="t_uq9obbi"/></g>`,
		"fallback": "fmicon:archive-minus-bulk",
	});
}

export default Component;
