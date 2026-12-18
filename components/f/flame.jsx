import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fery18bgh.css';
import '../../css/d/ds-4mjg6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fery18bgh"/><path class="ds-4mjg6d"/></g>`,
		"fallback": "kubai-line:flame",
	});
}

export default Component;
