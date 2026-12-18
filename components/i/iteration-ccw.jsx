import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ub4zj-brx.css';
import '../../css/p/p_g31nnmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ub4zj-brx"/><path class="p_g31nnmx"/></g>`,
		"fallback": "kubai-line:iteration-ccw",
	});
}

export default Component;
