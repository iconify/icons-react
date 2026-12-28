import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fjnca_gyl.css';
import '../../css/i/i8r8n6bue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fjnca_gyl"/><path class="i8r8n6bue"/></g>`,
		"fallback": "vadivam:square-arrow-down-enter",
	});
}

export default Component;
