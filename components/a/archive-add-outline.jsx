import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_uq9obbi.css';
import '../../css/k/kmq2q94xv.css';
import '../../css/g/gnt60acwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t_uq9obbi"/><path class="kmq2q94xv"/><path class="gnt60acwh"/></g>`,
		"fallback": "fmicon:archive-add-outline",
	});
}

export default Component;
