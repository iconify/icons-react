import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ga476kbmy.css';
import '../../css/w/wj40qj2we.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/e/eq2gdcbxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ga476kbmy"/><path class="wj40qj2we"/><path class="z3xgsmbkk"/><path class="eq2gdcbxn"/></g>`,
		"fallback": "fmicon:clipboard-text-outline",
	});
}

export default Component;
