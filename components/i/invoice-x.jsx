import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/po8bvsbei.css';
import '../../css/x/xfatjbbob.css';
import '../../css/d/dygl0op_e.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="po8bvsbei"/><path class="xfatjbbob"/><path class="dygl0op_e"/><path class="jhvqjybjh"/></g>`,
		"fallback": "kubai-line:invoice-x",
	});
}

export default Component;
