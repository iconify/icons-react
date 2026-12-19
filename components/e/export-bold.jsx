import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mlfrm6k2b.css';
import '../../css/m/mdb8w0b6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mlfrm6k2b"/><path class="mdb8w0b6d"/></g>`,
		"fallback": "fmicon:export-bold",
	});
}

export default Component;
