import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t9a-y5bqh.css';
import '../../css/j/j6op_tsrr.css';
import '../../css/h/hk7iusfqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t9a-y5bqh"/><path class="j6op_tsrr"/><path class="hk7iusfqv"/></g>`,
		"fallback": "kubai-line:folder-x",
	});
}

export default Component;
