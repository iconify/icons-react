import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c0nndg1vt.css';
import '../../css/z/zj4zb8bbp.css';
import '../../css/d/dygl0op_e.css';
import '../../css/r/r-fd_tbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c0nndg1vt"/><path class="zj4zb8bbp"/><path class="dygl0op_e"/><path class="r-fd_tbcc"/></g>`,
		"fallback": "kubai-line:clipboard",
	});
}

export default Component;
