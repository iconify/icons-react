import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gmq_agbrn.css';
import '../../css/y/yl19_cbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gmq_agbrn"/><path class="yl19_cbdy"/></g>`,
		"fallback": "kubai-line:redo",
	});
}

export default Component;
