import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hw2011bgt.css';
import '../../css/s/so0lvh8bd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hw2011bgt"/><path class="so0lvh8bd"/></g>`,
		"fallback": "kubai-line:american-football",
	});
}

export default Component;
