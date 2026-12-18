import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vxeygzbuk.css';
import '../../css/t/t6o7evn0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vxeygzbuk"/><path class="t6o7evn0w"/></g>`,
		"fallback": "kubai-line:pilcrow-right",
	});
}

export default Component;
