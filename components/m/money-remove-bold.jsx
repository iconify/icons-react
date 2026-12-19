import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uege8vbyu.css';
import '../../css/j/j69jnnexj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uege8vbyu"/><path class="j69jnnexj"/></g>`,
		"fallback": "fmicon:money-remove-bold",
	});
}

export default Component;
