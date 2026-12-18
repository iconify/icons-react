import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x_f-sfc3p.css';
import '../../css/w/w4ej3cc4q.css';
import '../../css/a/ae-_kpgkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x_f-sfc3p"/><path class="w4ej3cc4q"/><path class="ae-_kpgkt"/></g>`,
		"fallback": "kubai-line:message-square-lock",
	});
}

export default Component;
