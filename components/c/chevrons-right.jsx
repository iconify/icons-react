import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a983w7lan.css';
import '../../css/o/opr_qob-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a983w7lan"/><path class="opr_qob-c"/></g>`,
		"fallback": "kubai-line:chevrons-right",
	});
}

export default Component;
