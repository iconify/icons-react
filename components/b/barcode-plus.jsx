import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nm0aluvia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="4.5" y1="4" y2="20"/><line x1="9.5" x2="9.5" y1="4" y2="15.5"/><path class="nm0aluvia"/></g>`,
		"fallback": "nodo:barcode-plus",
	});
}

export default Component;
