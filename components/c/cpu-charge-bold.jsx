import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uz7dl_bdn.css';
import '../../css/o/ojxf5nb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uz7dl_bdn"/><path class="ojxf5nb3d"/></g>`,
		"fallback": "fmicon:cpu-charge-bold",
	});
}

export default Component;
