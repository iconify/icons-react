import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lpuhqkblm.css';
import '../../css/o/or-7nm3xj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lpuhqkblm"/><path class="or-7nm3xj"/></g>`,
		"fallback": "kubai-line:ticket",
	});
}

export default Component;
