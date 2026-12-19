import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/doh30jb9v.css';
import '../../css/p/p_f8b69ez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="doh30jb9v"/><path class="p_f8b69ez"/></g>`,
		"fallback": "fmicon:cloud-connection-bold",
	});
}

export default Component;
