import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ufmtxfmrf.css';
import '../../css/f/fhe9--9mj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ufmtxfmrf"/><path class="fhe9--9mj"/></g>`,
		"fallback": "fmicon:folder-minus-outline",
	});
}

export default Component;
