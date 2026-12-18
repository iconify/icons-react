import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qp2qn25rn.css';
import '../../css/f/fi64idxpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qp2qn25rn"/><path class="fi64idxpz"/></g>`,
		"fallback": "kubai-line:chef-hat",
	});
}

export default Component;
