import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uff6g6btj.css';
import '../../css/q/q7edpx2ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uff6g6btj"/><path class="q7edpx2ni"/></g>`,
		"fallback": "vadivam:message-square-lock",
	});
}

export default Component;
