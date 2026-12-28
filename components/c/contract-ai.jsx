import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ix4xzbcsc.css';
import '../../css/i/ih6cbob9p.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ix4xzbcsc"/><path class="ih6cbob9p"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:contract-ai",
	});
}

export default Component;
