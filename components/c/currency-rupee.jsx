import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qhg37z-ul.css';
import '../../css/t/tnp2bvbyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qhg37z-ul"/><path class="tnp2bvbyy"/></g>`,
		"fallback": "kubai-line:currency-rupee",
	});
}

export default Component;
