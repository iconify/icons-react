import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qzkzw8cvj.css';
import '../../css/c/c0kvrbb9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qzkzw8cvj"/><path class="c0kvrbb9x"/></g>`,
		"fallback": "kubai-line:remove-formatting",
	});
}

export default Component;
