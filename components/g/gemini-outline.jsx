import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f_pd8mbjs.css';
import '../../css/q/qo_lx0fls.css';
import '../../css/k/ktzvi-b3w.css';
import '../../css/h/hmqb92yej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f_pd8mbjs"/><path class="qo_lx0fls"/><path class="ktzvi-b3w"/><path class="hmqb92yej"/></g>`,
		"fallback": "fmicon:gemini-outline",
	});
}

export default Component;
