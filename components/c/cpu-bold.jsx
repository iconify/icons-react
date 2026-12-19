import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ojxf5nb3d.css';
import '../../css/u/ujuaxnt_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ojxf5nb3d"/><path class="ujuaxnt_i"/></g>`,
		"fallback": "fmicon:cpu-bold",
	});
}

export default Component;
