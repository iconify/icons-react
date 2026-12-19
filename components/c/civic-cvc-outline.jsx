import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gemhx3ebp.css';
import '../../css/d/d90j_v_qj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gemhx3ebp"/><path class="d90j_v_qj"/></g>`,
		"fallback": "fmicon:civic-cvc-outline",
	});
}

export default Component;
